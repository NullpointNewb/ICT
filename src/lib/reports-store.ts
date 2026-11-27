import { randomUUID } from "crypto";
import { dataFile, readJson, serialized, writeJson } from "./json-file";

/**
 * 커뮤니티 신고함 (서버 전용, MVP용 JSON 파일).
 * 회원이 글·댓글을 신고하면 쌓이고, 관리자만 목록을 볼 수 있다(권한 확인은 API에서 한다).
 */

export const REPORT_REASONS = ["spam", "abuse", "scam", "inappropriate", "other"] as const;
export type ReportReason = (typeof REPORT_REASONS)[number];
export type ReportStatus = "open" | "resolved";

export type Report = {
  id: string;
  postId: string;
  /** 댓글 신고일 때만 */
  replyId?: string;
  reason: ReportReason;
  detail: string;
  reporterId: string;
  reporterNickname: string;
  /** 신고 당시 내용. 글이 지워지거나 바뀌어도 관리자가 무엇이 신고됐는지 알 수 있게 남긴다. */
  snapshot: { title: string; author: string; body: string };
  status: ReportStatus;
  /** 처리 방법: 관리자가 직접 처리했는지, 대상이 삭제되어 자동 처리됐는지 */
  resolution?: "dismissed" | "deleted";
  createdAt: string;
  resolvedAt?: string;
};

const REPORTS_FILE = dataFile("reports.json");
const MAX_REPORTS = 2000;
const readAll = () => readJson<Report[]>(REPORTS_FILE, []);

export async function listReports(): Promise<Report[]> {
  const reports = await readAll();
  return [...reports].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function countOpenReports(): Promise<number> {
  return (await readAll()).filter((r) => r.status === "open").length;
}

const sameTarget = (r: Report, postId: string, replyId?: string) =>
  r.postId === postId && (r.replyId ?? null) === (replyId ?? null);

/** 같은 사람이 같은 대상을 아직 처리 안 된 상태로 이미 신고했으면 "duplicate". */
export function addReport(
  input: Omit<Report, "id" | "status" | "createdAt" | "resolution" | "resolvedAt">,
): Promise<Report | "duplicate"> {
  return serialized(async () => {
    const reports = await readAll();
    if (
      reports.some(
        (r) => r.status === "open" && r.reporterId === input.reporterId && sameTarget(r, input.postId, input.replyId),
      )
    ) {
      return "duplicate";
    }
    const report: Report = { ...input, id: randomUUID(), status: "open", createdAt: new Date().toISOString() };
    // 오래된 처리 완료 신고부터 정리해 파일이 끝없이 커지지 않게 한다.
    let next = [report, ...reports];
    if (next.length > MAX_REPORTS) {
      const open = next.filter((r) => r.status === "open");
      const done = next.filter((r) => r.status !== "open").sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      next = [...open, ...done].slice(0, MAX_REPORTS);
    }
    await writeJson(REPORTS_FILE, next);
    return report;
  });
}

/** 관리자가 신고를 처리 완료(무시) 또는 다시 열기. */
export function setReportStatus(id: string, status: ReportStatus): Promise<Report | null> {
  return serialized(async () => {
    const reports = await readAll();
    const report = reports.find((r) => r.id === id);
    if (!report) return null;
    report.status = status;
    if (status === "resolved") {
      report.resolution = "dismissed";
      report.resolvedAt = new Date().toISOString();
    } else {
      delete report.resolution;
      delete report.resolvedAt;
    }
    await writeJson(REPORTS_FILE, reports);
    return report;
  });
}

/**
 * 글·댓글이 삭제되면 관련 신고를 '삭제됨'으로 자동 처리한다.
 * replyId가 없으면 그 글과 글에 달린 댓글의 신고를 모두 처리한다.
 */
export function resolveReportsForDeleted(postId: string, replyId?: string): Promise<void> {
  return serialized(async () => {
    const reports = await readAll();
    const now = new Date().toISOString();
    let changed = false;
    for (const r of reports) {
      if (r.status !== "open" || r.postId !== postId) continue;
      if (replyId && r.replyId !== replyId) continue;
      r.status = "resolved";
      r.resolution = "deleted";
      r.resolvedAt = now;
      changed = true;
    }
    if (changed) await writeJson(REPORTS_FILE, reports);
  });
}
