import React from 'react';
import { X, Award, CheckCircle, BookOpen } from 'lucide-react';
import { RUBRIC_DATA } from '../data/initialData';

interface RubricModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RubricModal: React.FC<RubricModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-xl flex flex-col overflow-hidden border border-slate-200">
        {/* Modal Header */}
        <div className="bg-slate-900 px-6 py-5 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 text-indigo-300 rounded-lg border border-indigo-400/20">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold">국어과 수행평가 성취기준 및 채점 기준표</h2>
              <p className="text-slate-400 text-xs mt-0.5">중학교 3학년 | 글로컬 죽향 역사·문화탐방 사전 조사 보고서</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-700 text-sm">
          {/* 1. 성취기준 박스 */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>1. 교육과정 성취기준</span>
            </div>
            <div className="bg-white p-4 rounded-lg border border-slate-200 font-semibold text-indigo-950 text-xs sm:text-sm leading-relaxed">
              {RUBRIC_DATA.standard}
            </div>

            {/* 성취 수준 표 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {RUBRIC_DATA.levels.map((lvl) => (
                <div
                  key={lvl.level}
                  className={`p-3.5 rounded-lg border text-xs leading-relaxed ${
                    lvl.level === '상'
                      ? 'bg-indigo-50/70 border-indigo-200 font-medium text-slate-900'
                      : lvl.level === '중'
                      ? 'bg-white border-slate-200 text-slate-700'
                      : 'bg-slate-100/70 border-slate-200 text-slate-600'
                  }`}
                >
                  <div className="font-bold mb-1 text-indigo-700">성취수준 [{lvl.level}]</div>
                  <div>{lvl.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. 채점 기준 */}
          <div>
            <h3 className="font-bold text-slate-800 text-base mb-3 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-indigo-600" />
              <span>2. 세부 평가 영역 및 채점 기준</span>
            </h3>
            <div className="space-y-3">
              {RUBRIC_DATA.stages.map((item, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4 hover:border-slate-300 transition-colors">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-slate-800 text-sm">{item.stage}</span>
                    <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-md border border-indigo-100">
                      배점 {item.points}
                    </span>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed">{item.criteria}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3. 교수·학습 및 차시별 흐름 안내 */}
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
            <h4 className="font-bold text-slate-500 text-xs uppercase tracking-wider mb-3">
              📅 4차시 프로젝트 학습 흐름
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 text-xs">
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <div className="font-bold text-indigo-700 mb-1">1차시</div>
                <div className="text-slate-600">계획 세우기 & 모둠 편성 (과제 1)</div>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <div className="font-bold text-indigo-700 mb-1">2차시</div>
                <div className="text-slate-600">자료 수집, 정리, 개요 작성 (과제 2)</div>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <div className="font-bold text-indigo-700 mb-1">3차시</div>
                <div className="text-slate-600">쓰기 윤리 & 논술문 작성 (과제 3)</div>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <div className="font-bold text-indigo-700 mb-1">4차시</div>
                <div className="text-slate-600">보고서 발표 & 최종 제출 (과제 4)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-all shadow-xs active:scale-[0.98]"
          >
            확인 및 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
