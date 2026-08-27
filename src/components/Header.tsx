import React from 'react';
import {
  BookOpen,
  Calendar,
  Sparkles,
  Download,
  Printer,
  RotateCcw,
  CheckCircle2,
  BookmarkCheck,
  Building2,
  FileCheck
} from 'lucide-react';
import { ReportData } from '../types';

interface HeaderProps {
  currentStep: number;
  onStepChange: (step: number) => void;
  onOpenRubric: () => void;
  onOpenSchedule: () => void;
  onLoadSample: () => void;
  onReset: () => void;
  onDownloadHtml: () => void;
  onPrint: () => void;
  reportData: ReportData;
  saveStatus: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentStep,
  onStepChange,
  onOpenRubric,
  onOpenSchedule,
  onLoadSample,
  onReset,
  onDownloadHtml,
  onPrint,
  reportData,
  saveStatus
}) => {
  const steps = [
    { num: 1, title: '1차시 계획 수립', desc: '개인 탐구 계획 및 주제·목적 설정', icon: '📋' },
    { num: 2, title: '2차시 방문지 조사', desc: '상하이 8대 명소 자료·사진', icon: '📸' },
    { num: 3, title: '3차시 의(義) 논술문', desc: '담양 선비·의병 & 상하이 독립운동', icon: '✍️' },
    { num: 4, title: '4차시 검토 및 제출', desc: '쓰기 윤리 점검 & 보고서 발행', icon: '🚀' }
  ];

  const studentDisplay = reportData.student.studentName
    ? `${reportData.student.grade || '3학년'} ${reportData.student.classNum ? reportData.student.classNum + '반 ' : ''}${reportData.student.studentNum ? reportData.student.studentNum + '번 ' : ''}${reportData.student.studentName}`
    : '담양여자중학교 3학년';

  return (
    <header className="no-print bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      {/* Top Banner with Professional Polish styling */}
      <div className="px-4 sm:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3 border-b border-slate-100">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white text-lg font-bold shadow-xs shrink-0">
            🏛️
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-slate-100 text-slate-700 text-[11px] px-2 py-0.5 rounded font-semibold border border-slate-200">
                담양여자중학교
              </span>
              <span className="bg-indigo-50 text-indigo-700 text-[11px] px-2 py-0.5 rounded font-bold border border-indigo-100">
                [9국03-10] 쓰기 윤리 준수
              </span>
              {saveStatus && (
                <span className="text-slate-500 text-[11px] flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                  {saveStatus}
                </span>
              )}
            </div>
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 mt-0.5">
              2026. 글로컬 죽향 역사·문화탐방 사전 조사 보고서
              <span className="text-indigo-600 font-semibold text-sm sm:text-base ml-1">
                | 국어과 수행평가
              </span>
            </h1>
          </div>
        </div>

        {/* User Badge & Quick Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap justify-end w-full md:w-auto text-sm font-medium">
          {/* Student Info Pill */}
          <div className="hidden lg:flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 text-xs">
            <span className="text-slate-500">작성자:</span>
            <span className="text-indigo-700 font-bold">{studentDisplay}</span>
          </div>

          <div className="h-6 w-[1px] bg-slate-200 hidden lg:block"></div>

          <button
            onClick={onOpenRubric}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 border border-slate-200"
            title="성취기준 및 평가 채점 기준표 보기"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
            <span>성취기준·루브릭</span>
          </button>

          <button
            onClick={onOpenSchedule}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 border border-slate-200"
            title="3박 4일 세부 답사 일정표 보기"
          >
            <Calendar className="w-3.5 h-3.5 text-indigo-600" />
            <span>답사 일정표</span>
          </button>

          <button
            onClick={onLoadSample}
            className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 border border-indigo-200"
            title="모범적인 완성형 샘플 자료 채우기"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>모범 예시</span>
          </button>

          <button
            onClick={onReset}
            className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs rounded-lg transition-colors border border-slate-200"
            title="빈 양식으로 초기화"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onDownloadHtml}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-all shadow-xs flex items-center gap-1.5 active:scale-[0.98]"
            title="오프라인에서 열 수 있는 단일 HTML 파일로 즉시 다운로드"
          >
            <Download className="w-3.5 h-3.5" />
            <span>HTML 다운로드</span>
          </button>

          <button
            onClick={onPrint}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shadow-xs"
            title="인쇄 및 PDF 저장"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">인쇄/PDF</span>
          </button>
        </div>
      </div>

      {/* 4-Step Stepper Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2.5">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {steps.map((s) => {
            const isActive = currentStep === s.num;
            const isPassed = currentStep > s.num;

            return (
              <button
                key={s.num}
                onClick={() => onStepChange(s.num)}
                className={`flex items-center gap-3 p-2.5 rounded-xl text-left transition-all border ${
                  isActive
                    ? 'bg-indigo-50/80 border-indigo-300 text-indigo-950 shadow-xs ring-2 ring-indigo-500/20'
                    : isPassed
                    ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    : 'bg-white border-transparent text-slate-400 hover:bg-slate-50'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : isPassed
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {isPassed ? <FileCheck className="w-4 h-4" /> : s.num}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-xs sm:text-sm truncate text-slate-800">
                    {s.title}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate hidden sm:block">
                    {s.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
