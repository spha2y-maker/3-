import React, { useState } from 'react';
import {
  ShieldCheck,
  Award,
  Download,
  Printer,
  CheckCircle,
  FileText,
  Sparkles,
  ArrowLeft,
  Calendar,
  Send,
  Star,
  ExternalLink,
  Users,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ReportData, EthicsChecklist, SelfEvaluation } from '../types';
import { downloadHtmlFile } from '../utils/exportHtml';

interface Step4ReviewAndSubmitProps {
  data: ReportData;
  onChange: (updater: (prev: ReportData) => ReportData) => void;
  onPrev: () => void;
  onPrint: () => void;
}

export const Step4ReviewAndSubmit: React.FC<Step4ReviewAndSubmitProps> = ({
  data,
  onChange,
  onPrev,
  onPrint
}) => {
  const { ethics, evaluation, student, plan, sites, essay } = data;
  const [showSubmissionSuccess, setShowSubmissionSuccess] = useState(false);

  const handleEthicsToggle = (field: keyof EthicsChecklist) => {
    onChange((prev) => ({
      ...prev,
      ethics: {
        ...prev.ethics,
        [field]: !prev.ethics[field]
      }
    }));
  };

  const handleEvaluationChange = (field: keyof SelfEvaluation, value: any) => {
    onChange((prev) => ({
      ...prev,
      evaluation: {
        ...prev.evaluation,
        [field]: value
      }
    }));
  };

  const allEthicsPassed =
    ethics.checkedSource &&
    ethics.noPlagiarism &&
    ethics.correctQuotation &&
    ethics.truthfulData &&
    ethics.pledgeSigned;

  const handleSubmitAssignment = () => {
    if (!allEthicsPassed) {
      alert('쓰기 윤리 준수 체크리스트의 모든 항목을 확인하고 서약해 주세요.');
      return;
    }

    // Trigger celebratory confetti
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });

    const now = new Date().toLocaleString('ko-KR');
    onChange((prev) => ({
      ...prev,
      submittedAt: now,
      status: 'submitted'
    }));

    setShowSubmissionSuccess(true);
  };

  const handleDownload = () => {
    downloadHtmlFile(data);
  };

  return (
    <div className="space-y-6">
      {/* Step Introduction Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-2.5 py-0.5 bg-indigo-600 text-white text-xs font-bold rounded-md">
                4차시 과제
              </span>
              <span className="text-indigo-700 font-semibold text-xs">
                쓰기 윤리 점검 & 최종 보고서 제출 (수행평가 과제 4)
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              쓰기 윤리 자가진단 및 수행평가 보고서 최종 제출 🚀
            </h2>
            <p className="text-slate-600 text-sm mt-1 leading-relaxed">
              교육과정 성취기준 <strong>[9국03-10]</strong>에 따라 출처 표기와 표절 방지 서약을 점검하고,
              완성된 보고서를 단일 HTML 파일로 내려받거나 인쇄하여 제출하세요.
            </p>
          </div>
          <div className="hidden sm:flex w-12 h-12 bg-indigo-50 rounded-xl items-center justify-center text-2xl border border-indigo-100 shrink-0">
            🏅
          </div>
        </div>
      </div>

      {/* 1. 쓰기 윤리 준수 체크리스트 (성취기준 핵심) */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <div className="p-2 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-100">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base">
              1. [9국03-10] 쓰기 윤리 준수 자가진단표
            </h3>
            <p className="text-xs text-slate-500">
              학습자로서 정직하고 책임감 있는 태도로 글을 작성하였는지 스스로 점검합니다.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-indigo-50/30 cursor-pointer transition-all">
            <input
              type="checkbox"
              checked={ethics.checkedSource}
              onChange={() => handleEthicsToggle('checkedSource')}
              className="w-4 h-4 mt-0.5 accent-indigo-600 rounded"
            />
            <div className="text-xs sm:text-sm">
              <span className="font-bold text-slate-800">
                ① 자료 출처를 정확하고 투명하게 표기하였는가?
              </span>
              <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                국가보훈부, 독립기념관, 백과사전 등 인용한 글과 통계의 원출처를 명시하였습니다.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-indigo-50/30 cursor-pointer transition-all">
            <input
              type="checkbox"
              checked={ethics.noPlagiarism}
              onChange={() => handleEthicsToggle('noPlagiarism')}
              className="w-4 h-4 mt-0.5 accent-indigo-600 rounded"
            />
            <div className="text-xs sm:text-sm">
              <span className="font-bold text-slate-800">
                ② 타인의 글이나 보고서를 무단 복사·붙여넣기(표절)하지 않았는가?
              </span>
              <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                수집한 자료를 깊이 있게 이해하고, 나의 고유한 언어와 생각으로 재구성하여 서술하였습니다.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-indigo-50/30 cursor-pointer transition-all">
            <input
              type="checkbox"
              checked={ethics.correctQuotation}
              onChange={() => handleEthicsToggle('correctQuotation')}
              className="w-4 h-4 mt-0.5 accent-indigo-600 rounded"
            />
            <div className="text-xs sm:text-sm">
              <span className="font-bold text-slate-800">
                ③ 다른 사람의 말을 인용할 때 따옴표와 저자명을 올바르게 밝혔는가?
              </span>
              <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                직접 인용 및 간접 인용의 규칙을 올바르게 준수하였습니다.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-indigo-50/30 cursor-pointer transition-all">
            <input
              type="checkbox"
              checked={ethics.truthfulData}
              onChange={() => handleEthicsToggle('truthfulData')}
              className="w-4 h-4 mt-0.5 accent-indigo-600 rounded"
            />
            <div className="text-xs sm:text-sm">
              <span className="font-bold text-slate-800">
                ④ 사실을 왜곡하거나 과장하지 않고 객관적인 정보에 기반하여 기록하였는가?
              </span>
              <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">
                역사적 사실과 문화재 정보를 신뢰할 수 있는 공공 자료에 근거하여 작성하였습니다.
              </p>
            </div>
          </label>

          <label className="flex items-start gap-3 p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-200 cursor-pointer transition-all">
            <input
              type="checkbox"
              checked={ethics.pledgeSigned}
              onChange={() => handleEthicsToggle('pledgeSigned')}
              className="w-4 h-4 mt-0.5 accent-indigo-600 rounded"
            />
            <div className="text-xs sm:text-sm">
              <span className="font-bold text-indigo-950">
                ⑤ [서약] 본인은 담양여자중학교 학생으로서 쓰기 윤리를 성실히 지켰음을 엄숙히 서약합니다.
              </span>
              <p className="text-indigo-800 text-xs mt-0.5 font-medium">
                서약자: {student.school} {student.grade} {student.classNum}반 {student.studentName || '학생'}
              </p>
            </div>
          </label>
        </div>
      </div>

      {/* 2. 자기 평가 및 성찰 척도표 */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <div className="p-2 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-100">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base">2. 자가 평가 및 소감 성찰</h3>
            <p className="text-xs text-slate-500">
              수행평가 4대 영역별 달성도를 스스로 평가하고 종합 소감을 남깁니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="text-xs font-bold text-slate-700 mb-2">가. 계획 수립 단계</div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((score) => (
                <button
                  key={score}
                  onClick={() => handleEvaluationChange('planningScore', score)}
                  className={`p-1 rounded-md text-sm transition ${
                    evaluation.planningScore >= score ? 'text-amber-500' : 'text-slate-300'
                  }`}
                >
                  ★
                </button>
              ))}
              <span className="text-xs font-bold text-slate-600 ml-1">
                {evaluation.planningScore} / 5점
              </span>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="text-xs font-bold text-slate-700 mb-2">나. 자료 조사 & 사진 첨부</div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((score) => (
                <button
                  key={score}
                  onClick={() => handleEvaluationChange('researchScore', score)}
                  className={`p-1 rounded-md text-sm transition ${
                    evaluation.researchScore >= score ? 'text-amber-500' : 'text-slate-300'
                  }`}
                >
                  ★
                </button>
              ))}
              <span className="text-xs font-bold text-slate-600 ml-1">
                {evaluation.researchScore} / 5점
              </span>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="text-xs font-bold text-slate-700 mb-2">다. '의' 정신 논술문 작성</div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((score) => (
                <button
                  key={score}
                  onClick={() => handleEvaluationChange('essayScore', score)}
                  className={`p-1 rounded-md text-sm transition ${
                    evaluation.essayScore >= score ? 'text-amber-500' : 'text-slate-300'
                  }`}
                >
                  ★
                </button>
              ))}
              <span className="text-xs font-bold text-slate-600 ml-1">
                {evaluation.essayScore} / 5점
              </span>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="text-xs font-bold text-slate-700 mb-2">라. 쓰기 윤리 준수</div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((score) => (
                <button
                  key={score}
                  onClick={() => handleEvaluationChange('ethicsScore', score)}
                  className={`p-1 rounded-md text-sm transition ${
                    evaluation.ethicsScore >= score ? 'text-amber-500' : 'text-slate-300'
                  }`}
                >
                  ★
                </button>
              ))}
              <span className="text-xs font-bold text-slate-600 ml-1">
                {evaluation.ethicsScore} / 5점
              </span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
            종합 자가 성찰 및 수행 소감 (Reflection)
          </label>
          <textarea
            rows={3}
            value={evaluation.reflectionComment}
            onChange={(e) => handleEvaluationChange('reflectionComment', e.target.value)}
            placeholder="이번 사전 조사와 논술 작성을 통해 새롭게 깨달은 점이나 느낀 점을 서술하세요."
            className="w-full text-xs sm:text-sm p-3.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none leading-relaxed resize-none transition-all"
          />
        </div>
      </div>

      {/* 3. 과제 제출 및 파일 내보내기 액션 카드 */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-sm border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="bg-indigo-500/20 text-indigo-300 text-xs px-2.5 py-1 rounded-md font-bold inline-block mb-1 border border-indigo-400/20">
              최종 제출 준비 완료
            </span>
            <h3 className="text-lg font-bold">과제물 제출 및 결과물 저장</h3>
            <p className="text-slate-400 text-xs mt-0.5">
              인터넷 없이도 언제든 열람 가능한 단일 HTML 파일로 저장하거나, 출력하여 선생님께 제출하세요.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={handleDownload}
              className="px-4 py-2.5 bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 shadow-xs active:scale-[0.98]"
            >
              <Download className="w-4 h-4 text-indigo-600" />
              <span>단일 HTML 다운로드</span>
            </button>

            <button
              onClick={onPrint}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 border border-slate-700 active:scale-[0.98]"
            >
              <Printer className="w-4 h-4 text-slate-300" />
              <span>인쇄 / PDF 저장</span>
            </button>

            <button
              onClick={handleSubmitAssignment}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 shadow-xs active:scale-[0.98]"
            >
              <Send className="w-4 h-4" />
              <span>과제 최종 제출</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4. 실시간 보고서 종합 미리보기 카드 */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            <h3 className="font-bold text-slate-800 text-base">
              📄 최종 완성 보고서 미리보기 (Live Preview)
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-medium">
            총 {sites.length}개 탐방지 조사 및 논술문 수록
          </span>
        </div>

        {/* Report Preview Header Box */}
        <div className="bg-slate-900 text-white p-6 rounded-xl text-center space-y-1.5 border border-slate-800">
          <div className="text-xs text-indigo-300 font-semibold tracking-wider uppercase">담양여자중학교 3학년 국어과 수행평가</div>
          <h2 className="text-xl font-bold">{plan.mainTopic || '2026 글로컬 죽향 역사문화탐방 보고서'}</h2>
          <p className="text-xs text-slate-400">
            {student.school} {student.grade} {student.classNum}반 {student.studentNum}번 {student.studentName} | 중점 탐구: {student.interestField || '역사·문화 탐방'}
          </p>
        </div>

        {/* Site Investigation Highlights */}
        <div className="space-y-4">
          <h4 className="font-bold text-slate-800 text-sm border-l-4 border-indigo-600 pl-2.5">
            방문지별 심층 조사 요약 (총 {sites.length}곳)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sites.map((s, idx) => (
              <div
                key={s.id}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 hover:border-slate-300 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-700">
                    {idx + 1}. {s.siteName}
                  </span>
                  <span className="text-[10px] bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-600 font-semibold">
                    {s.day}일차 | {s.category}
                  </span>
                </div>

                {s.imageUrl && (
                  <div className="relative">
                    <img
                      src={s.imageUrl}
                      alt={s.siteName}
                      className="w-full h-28 object-cover rounded-lg border border-slate-200"
                    />
                    <div className="text-[10px] text-slate-500 mt-1">
                      📸 {s.imageCaption || s.siteName}
                    </div>
                  </div>
                )}

                <p className="text-xs text-slate-700 line-clamp-2 leading-relaxed">
                  <strong>의의:</strong> {s.historicalSignificance || '조사 내용 작성 중'}
                </p>

                <div className="text-[10px] text-slate-500 truncate">
                  <strong>출처:</strong> {s.sources || '출처 미기재'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Essay Preview */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
            <h4 className="font-bold text-slate-800 text-sm">
              ‘의(義)’ 정신 논술문: {essay.title || '제목 미작성'}
            </h4>
            <span className="text-xs text-indigo-700 font-bold bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
              {(essay.introduction + essay.bodyDamyang + essay.bodyShanghai + essay.conclusion).length}자
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <p className="indent-4">
              <strong className="text-indigo-800">[서론]</strong> {essay.introduction}
            </p>
            <p className="indent-4">
              <strong className="text-indigo-800">[본론 1 - 담양의 의]</strong> {essay.bodyDamyang}
            </p>
            <p className="indent-4">
              <strong className="text-indigo-800">[본론 2 - 상하이 독립운동]</strong> {essay.bodyShanghai}
            </p>
            <p className="indent-4">
              <strong className="text-indigo-800">[결론 - 21세기 실천]</strong> {essay.conclusion}
            </p>
          </div>

          {essay.keyTakeaway && (
            <div className="p-3.5 bg-white rounded-lg border border-slate-200 text-xs font-bold text-indigo-950 italic">
              " {essay.keyTakeaway} "
            </div>
          )}
        </div>
      </div>

      {/* Submission Success Modal */}
      {showSubmissionSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white max-w-md w-full rounded-2xl p-6 shadow-xl border border-slate-200 text-center space-y-4">
            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto border border-indigo-100">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>

            <div>
              <span className="text-xs font-bold px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md border border-indigo-100">
                과제 제출 완료 인증
              </span>
              <h3 className="text-lg font-bold text-slate-900 mt-2">
                수행평가 보고서가 성공적으로 제출되었습니다! 🎉
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                작성자: {student.school} {student.grade} {student.classNum}반 {student.studentName}
                <br />
                제출 일시: {data.submittedAt || new Date().toLocaleString()}
              </p>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-left text-xs text-slate-600 space-y-1.5">
              <div>✅ <strong>[9국03-10]</strong> 쓰기 윤리 준수 서약 완료</div>
              <div>✅ 상하이 {sites.length}개 탐방지 심층 조사 및 사진 첨부 완료</div>
              <div>✅ 담양-상하이 '의(義)' 정신 논술문 작성 완료</div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleDownload}
                className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-all shadow-xs active:scale-[0.98]"
              >
                HTML 파일 다운로드
              </button>
              <button
                onClick={() => setShowSubmissionSuccess(false)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition-colors border border-slate-200"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Prev button */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={onPrev}
          className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition-colors flex items-center gap-1.5 border border-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>3단계 논술문으로 돌아가기</span>
        </button>
      </div>
    </div>
  );
};
