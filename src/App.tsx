import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { RubricModal } from './components/RubricModal';
import { ScheduleModal } from './components/ScheduleModal';
import { Step1Planning } from './components/Step1Planning';
import { Step2SiteInvestigations } from './components/Step2SiteInvestigations';
import { Step3EssayWriting } from './components/Step3EssayWriting';
import { Step4ReviewAndSubmit } from './components/Step4ReviewAndSubmit';
import { ReportPrintView } from './components/ReportPrintView';
import { ReportData } from './types';
import { INITIAL_REPORT_DATA, DEFAULT_SITES } from './data/initialData';
import { downloadHtmlFile } from './utils/exportHtml';

const LOCAL_STORAGE_KEY = 'damyang_shanghai_report_2026';

export default function App() {
  const [reportData, setReportData] = useState<ReportData>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load from localStorage', e);
    }
    return INITIAL_REPORT_DATA;
  });

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isRubricOpen, setIsRubricOpen] = useState<boolean>(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState<boolean>(false);
  const [saveStatus, setSaveStatus] = useState<string>('자동 저장됨');

  // Auto-save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(reportData));
      setSaveStatus('자동 저장됨');
      const timer = setTimeout(() => setSaveStatus(''), 3000);
      return () => clearTimeout(timer);
    } catch (e) {
      console.error('Save failed', e);
    }
  }, [reportData]);

  const handleLoadSample = () => {
    if (window.confirm('모범 예시 보고서 데이터를 채우시겠습니까? 현재 작성 중인 내용이 예시 자료로 갱신됩니다.')) {
      setReportData(INITIAL_REPORT_DATA);
      setSaveStatus('모범 예시 적용 완료');
    }
  };

  const handleReset = () => {
    if (window.confirm('새로운 빈 보고서 양식으로 초기화하시겠습니까?')) {
      const blankData: ReportData = {
        student: {
          school: '담양여자중학교',
          grade: '3학년',
          classNum: '',
          studentNum: '',
          studentName: '',
          interestField: '',
          personalGoal: ''
        },
        plan: {
          mainTopic: "‘의(義)’의 길을 걷다 — 담양에서 상하이까지 역사문화탐방 사전 조사",
          purpose: "",
          inquiryQuestions: [
            "1. 1932년 윤봉길 의사의 홍커우 공원 의거가 독립운동사에 미친 영향은 무엇인가?",
            "2. 담양의 호남의병 정신과 상하이 독립운동의 공통된 '의(義)'는 무엇인가?",
            "3. 21세기 세계시민으로서 내가 실천할 '의(義)'의 자세는 무엇인가?"
          ],
          methodAndSource: "",
          safetyCheck: ""
        },
        sites: DEFAULT_SITES.map((s) => ({
          ...s,
          summary: '',
          historicalSignificance: '',
          mustSeePoints: '',
          visitTipsAndSafety: '',
          imageUrl: '',
          imageCaption: '',
          sources: ''
        })),
        essay: {
          title: "",
          introduction: "",
          bodyDamyang: "",
          bodyShanghai: "",
          conclusion: "",
          keyTakeaway: ""
        },
        ethics: {
          checkedSource: false,
          noPlagiarism: false,
          correctQuotation: false,
          truthfulData: false,
          pledgeSigned: false
        },
        evaluation: {
          planningScore: 5,
          researchScore: 5,
          essayScore: 5,
          ethicsScore: 5,
          reflectionComment: ""
        },
        status: 'draft'
      };
      setReportData(blankData);
      setCurrentStep(1);
    }
  };

  const handleDownloadHtml = () => {
    downloadHtmlFile(reportData);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header with Nav and Quick Tools */}
      <Header
        currentStep={currentStep}
        onStepChange={setCurrentStep}
        onOpenRubric={() => setIsRubricOpen(true)}
        onOpenSchedule={() => setIsScheduleOpen(true)}
        onLoadSample={handleLoadSample}
        onReset={handleReset}
        onDownloadHtml={handleDownloadHtml}
        onPrint={handlePrint}
        reportData={reportData}
        saveStatus={saveStatus}
      />

      {/* Main Form Content for Screen */}
      <main className="no-print flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 md:p-8">
        {currentStep === 1 && (
          <Step1Planning
            data={reportData}
            onChange={setReportData}
            onNext={() => {
              setCurrentStep(2);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentStep === 2 && (
          <Step2SiteInvestigations
            data={reportData}
            onChange={setReportData}
            onNext={() => {
              setCurrentStep(3);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onPrev={() => {
              setCurrentStep(1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentStep === 3 && (
          <Step3EssayWriting
            data={reportData}
            onChange={setReportData}
            onNext={() => {
              setCurrentStep(4);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onPrev={() => {
              setCurrentStep(2);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentStep === 4 && (
          <Step4ReviewAndSubmit
            data={reportData}
            onChange={setReportData}
            onPrev={() => {
              setCurrentStep(3);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onPrint={handlePrint}
          />
        )}
      </main>

      {/* Print view rendered only during window.print() */}
      <ReportPrintView data={reportData} />

      {/* Modals */}
      <RubricModal isOpen={isRubricOpen} onClose={() => setIsRubricOpen(false)} />
      <ScheduleModal isOpen={isScheduleOpen} onClose={() => setIsScheduleOpen(false)} />

      {/* Footer styled with Professional Polish theme */}
      <footer className="no-print bg-white border-t border-slate-200 py-5 px-6 sm:px-8 mt-12 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-[11px] font-medium text-slate-600">실시간 로컬 자동 저장 활성화</span>
            </div>
            <span className="text-slate-300 hidden sm:inline">|</span>
            <span className="font-semibold text-slate-700">담양여자중학교 3학년 국어과</span>
          </div>
          <div className="text-slate-400 text-center sm:text-right">
            성취기준 <strong className="text-indigo-600">[9국03-10]</strong> 쓰기 윤리를 지키며 글을 쓰는 태도를 지닌다.
          </div>
        </div>
      </footer>
    </div>
  );
}
