import React from 'react';
import { ReportData } from '../types';

interface ReportPrintViewProps {
  data: ReportData;
}

export const ReportPrintView: React.FC<ReportPrintViewProps> = ({ data }) => {
  const { student, plan, sites, essay, ethics, evaluation } = data;

  return (
    <div className="print-only hidden p-8 bg-white text-slate-900 text-sm max-w-4xl mx-auto space-y-6">
      {/* Print Header */}
      <div className="border-b-2 border-slate-900 pb-4 text-center">
        <div className="text-xs text-slate-500 font-semibold tracking-wider mb-1">
          담양여자중학교 3학년 국어과 수행평가 보고서 [9국03-10]
        </div>
        <h1 className="text-2xl font-black text-slate-900 mb-1">
          2026. 글로컬 죽향 역사·문화탐방 사전 조사 보고서
        </h1>
        <p className="text-sm font-bold text-slate-700">
          주제 : ‘의(義)’의 길을 걷다 — 담양에서 상하이까지
        </p>
      </div>

      {/* Student Meta Table */}
      <table className="w-full border-collapse border border-slate-400 text-xs">
        <tbody>
          <tr>
            <th className="border border-slate-400 bg-slate-100 p-2 w-24">학교명</th>
            <td className="border border-slate-400 p-2">{student.school}</td>
            <th className="border border-slate-400 bg-slate-100 p-2 w-24">학번 / 이름</th>
            <td className="border border-slate-400 p-2 font-bold">
              {student.grade} {student.classNum}반 {student.studentNum}번 {student.studentName}
            </td>
            <th className="border border-slate-400 bg-slate-100 p-2 w-24">중점 탐구영역</th>
            <td className="border border-slate-400 p-2">{student.interestField || '역사·문화 탐방'}</td>
          </tr>
        </tbody>
      </table>

      {/* 1. 탐방 개요 및 계획 */}
      <div className="space-y-2">
        <h2 className="text-base font-bold text-slate-900 border-b border-slate-400 pb-1">
          1. 탐방 개요 및 개인 조사 계획 (1차시)
        </h2>
        <div className="text-xs space-y-1.5 pl-2">
          <p>
            <strong>• 조사 주제:</strong> {plan.mainTopic}
          </p>
          <p>
            <strong>• 조사 목적:</strong> {plan.purpose}
          </p>
          {student.personalGoal && (
            <p>
              <strong>• 나의 탐구 목표:</strong> {student.personalGoal}
            </p>
          )}
          <div>
            <strong>• 핵심 탐구 질문:</strong>
            <ul className="list-disc pl-5 mt-0.5 space-y-0.5">
              {plan.inquiryQuestions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ul>
          </div>
          <p>
            <strong>• 안전 및 사전 준비:</strong> {plan.safetyCheck}
          </p>
        </div>
      </div>

      {/* 2. 방문지별 심층 조사 자료 */}
      <div className="space-y-4 page-break">
        <h2 className="text-base font-bold text-slate-900 border-b border-slate-400 pb-1">
          2. 방문지별 심층 조사 및 사진 첨부 (2차시)
        </h2>
        <div className="space-y-4">
          {sites.map((s, idx) => (
            <div key={s.id} className="border border-slate-300 rounded-lg p-3 text-xs space-y-2">
              <div className="flex justify-between items-center border-b border-slate-200 pb-1">
                <span className="font-bold text-sm">
                  {idx + 1}. {s.siteName} {s.chineseName && `(${s.chineseName})`}
                </span>
                <span className="bg-slate-100 px-2 py-0.5 rounded font-semibold text-[11px]">
                  {s.day}일차 | {s.category}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {s.imageUrl && (
                  <div className="col-span-1 text-center">
                    <img
                      src={s.imageUrl}
                      alt={s.siteName}
                      className="w-full h-24 object-cover border border-slate-300 rounded"
                    />
                    <div className="text-[10px] text-slate-500 mt-1">
                      📸 {s.imageCaption || s.siteName}
                    </div>
                  </div>
                )}
                <div className={s.imageUrl ? 'col-span-2 space-y-1' : 'col-span-3 space-y-1'}>
                  <p>
                    <strong>[요약]</strong> {s.summary}
                  </p>
                  <p>
                    <strong>[역사·문화적 의의]</strong> {s.historicalSignificance}
                  </p>
                  <p>
                    <strong>[관람 포인트]</strong> {s.mustSeePoints}
                  </p>
                  <p>
                    <strong>[팁 및 안전]</strong> {s.visitTipsAndSafety}
                  </p>
                  <p className="text-slate-600 bg-slate-50 p-1 rounded">
                    <strong>[출처(쓰기윤리)]</strong> {s.sources}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. 논술형 글쓰기 */}
      <div className="space-y-3 page-break">
        <h2 className="text-base font-bold text-slate-900 border-b border-slate-400 pb-1">
          3. 국외역사문화탐방 연계 '의(義)' 정신 논술문 (3차시)
        </h2>
        <div className="bg-slate-50 border border-slate-300 rounded-lg p-4 text-xs space-y-3">
          <h3 className="text-center font-bold text-sm text-slate-900 border-b border-slate-200 pb-1.5">
            {essay.title || '‘의(義)’의 길을 걷다'}
          </h3>
          <p className="indent-4 leading-relaxed">
            <strong>[서론]</strong> {essay.introduction}
          </p>
          <p className="indent-4 leading-relaxed">
            <strong>[본론 1 - 담양의 의]</strong> {essay.bodyDamyang}
          </p>
          <p className="indent-4 leading-relaxed">
            <strong>[본론 2 - 상하이 독립운동]</strong> {essay.bodyShanghai}
          </p>
          <p className="indent-4 leading-relaxed">
            <strong>[결론 - 21세기 실천]</strong> {essay.conclusion}
          </p>
          {essay.keyTakeaway && (
            <div className="p-2 bg-white border-l-4 border-slate-800 font-bold italic">
              " {essay.keyTakeaway} "
            </div>
          )}
        </div>
      </div>

      {/* 4. 쓰기 윤리 준수 확인 및 서약 */}
      <div className="border border-slate-400 rounded-lg p-3 text-xs space-y-2">
        <div className="font-bold text-slate-900">
          4. [9국03-10] 쓰기 윤리 준수 서약 및 자가 평가 (4차시)
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            ✔ 출처 정확 표기 | ✔ 표절 없음 | ✔ 올바른 인용 부호 | ✔ 왜곡 없는 사실 기록
          </div>
          <div className="text-right">
            평가 점수: 계획({evaluation.planningScore}/5) · 조사({evaluation.researchScore}/5) · 논술({evaluation.essayScore}/5) · 윤리({evaluation.ethicsScore}/5)
          </div>
        </div>
        <p className="text-slate-600 bg-slate-50 p-1.5 rounded">
          <strong>자가 성찰:</strong> {evaluation.reflectionComment}
        </p>
        <div className="text-right font-bold pt-2">
          서약자: {student.school} {student.studentName} (인/서명)
        </div>
      </div>
    </div>
  );
};
