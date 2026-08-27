import React from 'react';
import {
  User,
  Target,
  HelpCircle,
  ShieldCheck,
  Plus,
  Trash2,
  Sparkles,
  ArrowRight,
  Compass
} from 'lucide-react';
import { ReportData } from '../types';

interface Step1PlanningProps {
  data: ReportData;
  onChange: (updater: (prev: ReportData) => ReportData) => void;
  onNext: () => void;
}

const INTEREST_SUGGESTIONS = [
  '역사·독립운동',
  '호남의병·충절정신',
  '담양 선비·가사문학',
  '근현대 도시·건축',
  '전통 정원·문화예술',
  '미래 과학기술·AI',
  '글로벌 문화콘텐츠'
];

export const Step1Planning: React.FC<Step1PlanningProps> = ({ data, onChange, onNext }) => {
  const { student, plan } = data;

  const handleStudentChange = (field: keyof typeof student, value: any) => {
    onChange((prev) => ({
      ...prev,
      student: {
        ...prev.student,
        [field]: value
      }
    }));
  };

  const handlePlanChange = (field: keyof typeof plan, value: any) => {
    onChange((prev) => ({
      ...prev,
      plan: {
        ...prev.plan,
        [field]: value
      }
    }));
  };

  const updateQuestion = (index: number, value: string) => {
    onChange((prev) => {
      const nextQ = [...prev.plan.inquiryQuestions];
      nextQ[index] = value;
      return {
        ...prev,
        plan: {
          ...prev.plan,
          inquiryQuestions: nextQ
        }
      };
    });
  };

  const addQuestion = () => {
    onChange((prev) => ({
      ...prev,
      plan: {
        ...prev.plan,
        inquiryQuestions: [
          ...prev.plan.inquiryQuestions,
          `${prev.plan.inquiryQuestions.length + 1}. 새로운 탐구 질문을 입력하세요.`
        ]
      }
    }));
  };

  const removeQuestion = (index: number) => {
    onChange((prev) => ({
      ...prev,
      plan: {
        ...prev.plan,
        inquiryQuestions: prev.plan.inquiryQuestions.filter((_, i) => i !== index)
      }
    }));
  };

  return (
    <div className="space-y-6">
      {/* Step Introduction Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 bg-indigo-600 text-white text-xs font-bold rounded-md">
              1차시 개인 과제
            </span>
            <span className="text-indigo-700 font-semibold text-xs">
              개인 사전 탐구 계획 수립 (수행평가 과제 1)
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            기본 인적사항 및 개인 탐방 사전 조사 계획 수립 📋
          </h2>
          <p className="text-slate-600 text-sm mt-1 leading-relaxed">
            탐방의 목적과 필요성이 잘 드러나는 주제를 선정하고, 나만의 탐구 질문과 사전 준비 계획을 체계적으로 수립해 보세요.
          </p>
        </div>
        <div className="hidden sm:flex w-12 h-12 bg-indigo-50 rounded-xl items-center justify-center text-2xl border border-indigo-100 shrink-0">
          🎒
        </div>
      </div>

      {/* 1. 기본 작성자 정보 및 개인 탐구 영역 */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <div className="p-2 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-100">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base">1. 작성자 인적사항 및 개인 탐구 계획</h3>
            <p className="text-xs text-slate-500">본인의 학적 사항과 개인별 중점 탐구 영역을 기재합니다.</p>
          </div>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">학교명</label>
            <input
              type="text"
              value={student.school}
              onChange={(e) => handleStudentChange('school', e.target.value)}
              className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none font-medium transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">학년</label>
            <input
              type="text"
              value={student.grade}
              onChange={(e) => handleStudentChange('grade', e.target.value)}
              className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none font-medium transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">반</label>
            <input
              type="text"
              value={student.classNum}
              onChange={(e) => handleStudentChange('classNum', e.target.value)}
              className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none font-medium transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">번호</label>
            <input
              type="text"
              value={student.studentNum}
              onChange={(e) => handleStudentChange('studentNum', e.target.value)}
              className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none font-medium transition-all"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">작성자 성명</label>
            <input
              type="text"
              value={student.studentName}
              onChange={(e) => handleStudentChange('studentName', e.target.value)}
              className="w-full text-sm px-3 py-2 bg-indigo-50/50 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none font-bold text-indigo-900 transition-all"
            />
          </div>
        </div>

        {/* Interest Field & Goal Cards */}
        <div className="space-y-4 pt-1">
          <div>
            <div className="flex items-center justify-between mb-1.5 flex-wrap gap-2">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-indigo-600" />
                <span>나의 중점 탐구 영역 (관심 주제)</span>
              </label>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] text-slate-400">추천 분야:</span>
                {INTEREST_SUGGESTIONS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleStudentChange('interestField', tag)}
                    className="text-[11px] px-2 py-0.5 bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 rounded-md border border-slate-200 hover:border-indigo-200 transition-colors"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
            <input
              type="text"
              value={student.interestField || ''}
              onChange={(e) => handleStudentChange('interestField', e.target.value)}
              placeholder="예: 역사·독립운동 및 호남의병 충절 정신 융합"
              className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none font-medium text-slate-800 transition-all"
            />
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>나의 탐방 목표 및 학습 다짐</span>
            </label>
            <textarea
              rows={3}
              value={student.personalGoal || ''}
              onChange={(e) => handleStudentChange('personalGoal', e.target.value)}
              placeholder="이번 3박 4일 탐방을 통해 개인적으로 이루고자 하는 배움의 목표와 성찰 다짐을 적어보세요."
              className="w-full text-xs sm:text-sm p-3 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none leading-relaxed transition-all resize-none"
            />
          </div>
        </div>
      </div>

      {/* 2. 탐방 주제 및 목적 설정 */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <div className="p-2 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-100">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base">2. 탐방 주제 및 목적 설정</h3>
            <p className="text-xs text-slate-500">
              보고서의 목적과 필요성이 명확히 드러나도록 탐방의 핵심 주제를 설정합니다.
            </p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
            보고서 대표 주제 (Title)
          </label>
          <input
            type="text"
            value={plan.mainTopic}
            onChange={(e) => handlePlanChange('mainTopic', e.target.value)}
            className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none font-bold text-slate-800 transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
            조사 목적 및 필요성 (Why & What)
          </label>
          <textarea
            rows={3}
            value={plan.purpose}
            onChange={(e) => handlePlanChange('purpose', e.target.value)}
            placeholder="왜 이 탐방이 필요하며 무엇을 배우고자 하는지 구체적으로 서술하세요."
            className="w-full text-sm p-3.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none leading-relaxed transition-all resize-none"
          />
        </div>
      </div>

      {/* 3. 핵심 탐구 질문 (Inquiry Questions) */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-100">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">3. 사전 핵심 탐구 질문</h3>
              <p className="text-xs text-slate-500">답사 전 답을 찾고자 하는 나만의 핵심 질문을 정리합니다.</p>
            </div>
          </div>
          <button
            onClick={addQuestion}
            className="text-xs text-indigo-600 hover:text-indigo-700 font-bold flex items-center gap-1 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg border border-indigo-100 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> 질문 추가
          </button>
        </div>

        <div className="space-y-3">
          {plan.inquiryQuestions.map((q, idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-800 font-bold text-xs flex items-center justify-center shrink-0 mt-1">
                Q{idx + 1}
              </span>
              <textarea
                rows={2}
                value={q}
                onChange={(e) => updateQuestion(idx, e.target.value)}
                className="flex-1 text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none leading-relaxed transition-all resize-none"
              />
              <button
                onClick={() => removeQuestion(idx)}
                disabled={plan.inquiryQuestions.length <= 1}
                className="p-2 text-slate-400 hover:text-rose-500 disabled:opacity-30 transition-colors mt-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 4. 자료 조사 방법 및 안전 수칙 */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
          <div className="p-2 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-100">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base">4. 조사 방법 및 개인 해외 안전 계획</h3>
            <p className="text-xs text-slate-500">신뢰할 만한 출처 선정 계획과 현지 개인 안전 수칙을 작성합니다.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              자료 조사 방법 및 참고 출처 계획
            </label>
            <textarea
              rows={3}
              value={plan.methodAndSource}
              onChange={(e) => handlePlanChange('methodAndSource', e.target.value)}
              placeholder="예: 국가보훈부 자료실, 독립기념관 사적지 포털, 백범일지 강독 등"
              className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none leading-relaxed resize-none transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
              개인 해외 탐방 안전 및 현지 수칙 숙지
            </label>
            <textarea
              rows={3}
              value={plan.safetyCheck}
              onChange={(e) => handlePlanChange('safetyCheck', e.target.value)}
              placeholder="예: 비상 연락망 상시 소지, 개인 소지품 분실 방지, 현지 질서 준수 등"
              className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none leading-relaxed resize-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Next Step Button */}
      <div className="flex justify-end pt-2">
        <button
          onClick={onNext}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-sm transition-all flex items-center gap-2 active:scale-[0.98]"
        >
          <span>2단계: 방문지별 심층 조사 작성하기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
