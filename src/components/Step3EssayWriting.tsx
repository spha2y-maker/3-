import React, { useState } from 'react';
import {
  PenTool,
  Sparkles,
  Flame,
  ArrowRight,
  ArrowLeft,
  Compass,
  Lightbulb,
  CheckCircle2,
  Copy,
  BookOpen
} from 'lucide-react';
import { ReportData, EssayWriting } from '../types';

interface Step3EssayWritingProps {
  data: ReportData;
  onChange: (updater: (prev: ReportData) => ReportData) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const Step3EssayWriting: React.FC<Step3EssayWritingProps> = ({
  data,
  onChange,
  onNext,
  onPrev
}) => {
  const { essay } = data;
  const [activeGuideTab, setActiveGuideTab] = useState<'damyang' | 'shanghai' | 'global'>('damyang');

  const handleEssayChange = (field: keyof EssayWriting, value: string) => {
    onChange((prev) => ({
      ...prev,
      essay: {
        ...prev.essay,
        [field]: value
      }
    }));
  };

  // Text length calculations
  const totalText =
    (essay.introduction || '') +
    (essay.bodyDamyang || '') +
    (essay.bodyShanghai || '') +
    (essay.conclusion || '');

  const charCountWithSpaces = totalText.length;
  const charCountNoSpaces = totalText.replace(/\s/g, '').length;
  const wordCount = totalText.trim() ? totalText.trim().split(/\s+/).length : 0;

  // Recommended target: 600 ~ 1200 characters
  const targetChars = 800;
  const progressPercent = Math.min(100, Math.round((charCountWithSpaces / targetChars) * 100));

  const keywordSuggestions = [
    '담양의 호남의병',
    '면앙정 송순',
    '대나무의 올곧은 절개',
    '충절과 선비정신',
    '상하이 대한민국 임시정부',
    '매헌 윤봉길 의사 의거',
    '백범 김구 선생',
    '21세기 세계시민의식',
    '정의와 인권',
    '더불어 사는 평화'
  ];

  return (
    <div className="space-y-6">
      {/* Step Introduction Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-2.5 py-0.5 bg-indigo-600 text-white text-xs font-bold rounded-md">
                3차시 과제
              </span>
              <span className="text-indigo-700 font-semibold text-xs">
                국외역사문화탐방 연계 논술형 글쓰기 (수행평가 과제 3)
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              ‘의(義)’의 길을 걷다 — 담양에서 상하이까지 논술문 ✍️
            </h2>
            <p className="text-slate-600 text-sm mt-1 leading-relaxed">
              담양의 선비·의병 정신(충절과 대나무의 절개)과 상하이 독립운동(임시정부, 윤봉길 의사)의 역사를 융합하여,
              <strong> 21세기 세계시민으로서 내가 실천할 '의(義)'에 대한 나만의 논술문</strong>을 작성하세요.
            </p>
          </div>

          {/* Real-time stats */}
          <div className="text-right shrink-0 bg-slate-50 p-3.5 rounded-xl border border-slate-200 hidden sm:block">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">작성 글자 수</div>
            <div className="text-xl font-extrabold text-indigo-700">
              {charCountWithSpaces}자
            </div>
            <div className="text-[10px] text-slate-400 font-medium mt-0.5">
              (공백 제외: {charCountNoSpaces}자 / {wordCount}어절)
            </div>
          </div>
        </div>

        {/* Progress gauge */}
        <div className="mt-4">
          <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
            <span>논술 분량 달성도 (권장: 600~1,000자 이상)</span>
            <span className="text-indigo-700 font-bold">{progressPercent}% 달성</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200/60">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                progressPercent >= 100 ? 'bg-emerald-600' : 'bg-indigo-600'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Writing Helper Cards & Keywords */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
            <Lightbulb className="w-4 h-4 text-indigo-600" />
            <span>논술 작성을 위한 발상 도우미 & 핵심 키워드</span>
          </div>
          <div className="flex gap-1.5">
            <button
              onClick={() => setActiveGuideTab('damyang')}
              className={`px-3 py-1.5 text-xs rounded-lg font-bold transition-all border ${
                activeGuideTab === 'damyang'
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              🎋 담양의 '의'
            </button>
            <button
              onClick={() => setActiveGuideTab('shanghai')}
              className={`px-3 py-1.5 text-xs rounded-lg font-bold transition-all border ${
                activeGuideTab === 'shanghai'
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              🏛️ 상하이의 '의'
            </button>
            <button
              onClick={() => setActiveGuideTab('global')}
              className={`px-3 py-1.5 text-xs rounded-lg font-bold transition-all border ${
                activeGuideTab === 'global'
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              🌏 21세기 실천
            </button>
          </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 leading-relaxed">
          {activeGuideTab === 'damyang' && (
            <p>
              💡 <strong>담양의 '의(義)' 정신</strong>: 담양은 송순의 면앙정가, 송강 정철의 가사문학 등 올곧은 선비문화와 임진왜란 당시 고경명 의병장 등 호남의병의 충절이 살아 숨 쉬는 고장입니다. 사철 푸르고 곧게 뻗은 대나무의 절개처럼 불의에 타협하지 않는 정신을 서술해 보세요.
            </p>
          )}
          {activeGuideTab === 'shanghai' && (
            <p>
              💡 <strong>상하이의 '의(義)' 정신</strong>: 1919년 3·1 운동의 결실로 세워진 대한민국 임시정부 청사와 1932년 루쉰공원에서 조국의 독립을 위해 목숨을 바친 윤봉길 의사의 결단은 민족의 자주독립과 세계 평화를 위한 불꽃이었습니다.
            </p>
          )}
          {activeGuideTab === 'global' && (
            <p>
              💡 <strong>21세기 세계시민의 '의(義)'</strong>: 오늘날의 '의'는 거창한 희생뿐만 아니라, 일상 속에서 정직과 쓰기 윤리를 지키고, 사회적 약자를 배려하며, 지구촌의 평화와 인권을 위해 연대하고 실천하는 성숙한 민주시민의 태도입니다.
            </p>
          )}
        </div>

        {/* Suggested Keywords */}
        <div className="flex items-center gap-1.5 flex-wrap pt-1">
          <span className="text-[11px] font-bold text-slate-500 mr-1 uppercase tracking-wider">추천 키워드:</span>
          {keywordSuggestions.map((kw, i) => (
            <span
              key={i}
              className="px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-md text-xs font-semibold cursor-default"
            >
              #{kw}
            </span>
          ))}
        </div>
      </div>

      {/* Main Essay Writing Form */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
        {/* Essay Title */}
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center justify-between">
            <span>논술문 제목 (Title)</span>
            <span className="text-[11px] text-slate-400 font-normal lowercase">
              주제와 문제의식이 잘 드러나도록 참신하게 지어보세요.
            </span>
          </label>
          <input
            type="text"
            value={essay.title}
            onChange={(e) => handleEssayChange('title', e.target.value)}
            placeholder="예: 대나무의 푸른 절개에서 황포강의 독립 불꽃으로"
            className="w-full text-base font-bold px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none text-slate-800 transition-all"
          />
        </div>

        {/* 1. 서론 */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-bold flex items-center justify-center">
                1
              </span>
              <span>[서론] 문제 제기 및 탐방 동기</span>
            </label>
            <span className="text-[11px] font-semibold text-slate-400">
              {(essay.introduction || '').length}자
            </span>
          </div>
          <p className="text-[11px] text-slate-500">
            담양의 역사문화적 배경을 소개하고, 왜 이번 상하이 역사문화탐방을 떠나게 되었는지 동기와 탐구의 출발점을 서술합니다.
          </p>
          <textarea
            rows={4}
            value={essay.introduction}
            onChange={(e) => handleEssayChange('introduction', e.target.value)}
            placeholder="서론 내용을 입력하세요..."
            className="w-full text-xs sm:text-sm p-3.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none leading-relaxed resize-none transition-all"
          />
        </div>

        {/* 2. 본론 1: 담양의 의 정신 */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-bold flex items-center justify-center">
                2
              </span>
              <span>[본론 1] 담양의 ‘의(義)’ 정신 (의병, 선비정신, 대나무 절개)</span>
            </label>
            <span className="text-[11px] font-semibold text-slate-400">
              {(essay.bodyDamyang || '').length}자
            </span>
          </div>
          <p className="text-[11px] text-slate-500">
            담양의 선조들이 지켜온 충절과 불의에 굴하지 않는 대나무의 정신, 호남의병의 역사적 의미를 논리적으로 밝혀 봅니다.
          </p>
          <textarea
            rows={5}
            value={essay.bodyDamyang}
            onChange={(e) => handleEssayChange('bodyDamyang', e.target.value)}
            placeholder="본론 1 내용을 입력하세요..."
            className="w-full text-xs sm:text-sm p-3.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none leading-relaxed resize-none transition-all"
          />
        </div>

        {/* 3. 본론 2: 상하이의 독립운동 현장 */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-bold flex items-center justify-center">
                3
              </span>
              <span>[본론 2] 상하이의 독립운동 현장과 선열들의 숭고한 희생</span>
            </label>
            <span className="text-[11px] font-semibold text-slate-400">
              {(essay.bodyShanghai || '').length}자
            </span>
          </div>
          <p className="text-[11px] text-slate-500">
            임시정부 청사와 윤봉길 의사의 의거 현장(루쉰공원)이 우리 민족과 세계사에 남긴 역사적 교훈과 가치를 분석합니다.
          </p>
          <textarea
            rows={5}
            value={essay.bodyShanghai}
            onChange={(e) => handleEssayChange('bodyShanghai', e.target.value)}
            placeholder="본론 2 내용을 입력하세요..."
            className="w-full text-xs sm:text-sm p-3.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none leading-relaxed resize-none transition-all"
          />
        </div>

        {/* 4. 결론 */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-bold flex items-center justify-center">
                4
              </span>
              <span>[결론] 21세기 세계시민으로서 내가 실천할 ‘의(義)’의 자세</span>
            </label>
            <span className="text-[11px] font-semibold text-slate-400">
              {(essay.conclusion || '').length}자
            </span>
          </div>
          <p className="text-[11px] text-slate-500">
            앞선 논의를 종합하여, 오늘날을 살아가는 중학생인 내가 일상과 세계 속에서 계승하고 실천할 구체적인 다짐을 제시합니다.
          </p>
          <textarea
            rows={4}
            value={essay.conclusion}
            onChange={(e) => handleEssayChange('conclusion', e.target.value)}
            placeholder="결론 내용을 입력하세요..."
            className="w-full text-xs sm:text-sm p-3.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none leading-relaxed resize-none transition-all"
          />
        </div>

        {/* 5. 핵심 한 줄 다짐 */}
        <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
          <label className="block text-xs font-bold text-indigo-900 mb-1.5 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-indigo-600" />
            <span>나만의 핵심 한 줄 의(義) 다짐문 (Slogan)</span>
          </label>
          <input
            type="text"
            value={essay.keyTakeaway || ''}
            onChange={(e) => handleEssayChange('keyTakeaway', e.target.value)}
            placeholder="예: 담양의 올곧은 대나무 정신을 가슴에 품고, 정의와 인류애를 실천하는 글로벌 리더가 되겠습니다!"
            className="w-full text-xs sm:text-sm px-3.5 py-2 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white font-medium text-slate-800 transition-all"
          />
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={onPrev}
          className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition-colors flex items-center gap-1.5 border border-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>2단계로 돌아가기</span>
        </button>

        <button
          onClick={onNext}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-sm transition-all flex items-center gap-2 active:scale-[0.98]"
        >
          <span>4단계: 쓰기 윤리 점검 및 최종 제출하기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
