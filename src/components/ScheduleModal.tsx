import React, { useState } from 'react';
import { X, Calendar, MapPin, Plane, Clock, Utensils, Info } from 'lucide-react';
import { ITINERARY_SCHEDULE } from '../data/initialData';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({ isOpen, onClose }) => {
  const [selectedDay, setSelectedDay] = useState<number>(1);

  if (!isOpen) return null;

  const currentSchedule = ITINERARY_SCHEDULE.find((s) => s.day === selectedDay) || ITINERARY_SCHEDULE[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-xl flex flex-col overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="bg-slate-900 px-6 py-5 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 text-indigo-300 rounded-lg border border-indigo-400/20">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold">2026. 글로컬 죽향 역사·문화탐방 세부 일정표</h2>
              <p className="text-slate-400 text-xs mt-0.5">담양여자중학교 3학년 | 담양 ↔ 인천 ↔ 상하이 3박 4일 탐방</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-2 overflow-x-auto">
          {ITINERARY_SCHEDULE.map((s) => (
            <button
              key={s.day}
              onClick={() => setSelectedDay(s.day)}
              className={`px-4 py-2.5 font-bold text-xs rounded-t-lg transition-all flex items-center gap-2 border-t border-x ${
                selectedDay === s.day
                  ? 'bg-white text-indigo-700 border-slate-200 border-b-transparent shadow-xs'
                  : 'bg-transparent text-slate-500 border-transparent hover:text-slate-700'
              }`}
            >
              <span>{s.day}일차</span>
              <span className="text-[11px] font-normal text-slate-400">({s.date})</span>
            </button>
          ))}
        </div>

        {/* Schedule Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Day Overview Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center gap-3">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-100 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">탐방 지역</div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">{currentSchedule.regions.join(' ➔ ')}</div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center gap-3">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-100 shrink-0">
                <Plane className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">교통편</div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">{currentSchedule.transport}</div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center gap-3">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-100 shrink-0">
                <Utensils className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">식사 계획 (조/중/석)</div>
                <div className="text-xs font-medium text-slate-800 mt-0.5">
                  {currentSchedule.meals.breakfast} / {currentSchedule.meals.lunch} / {currentSchedule.meals.dinner}
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-600" />
              <span>{selectedDay}일차 상세 시간표 및 주요 활동</span>
            </h3>
            <div className="relative pl-6 border-l-2 border-slate-200 space-y-3.5 my-2">
              {currentSchedule.timeline.map((item, idx) => (
                <div key={idx} className="relative group">
                  <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-indigo-600 border-2 border-white shadow-xs" />
                  <div className="bg-slate-50 hover:bg-slate-100/80 p-3.5 rounded-xl border border-slate-200 transition-colors">
                    <span className="inline-block px-2.5 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded font-mono text-xs font-bold mr-2">
                      {item.time}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-800">{item.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Note */}
          <div className="flex items-start gap-2.5 p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-500 leading-relaxed">
            <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <p>
              ※ 상기 계획은 항공편, 현지 사정, 기상 상황 및 학교 안전 지침에 따라 일부 변동될 수 있습니다.
              현지 탐방 시 사전 조사한 관람 팁과 안전 수칙을 철저히 준수해 주세요.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-between items-center">
          <div className="text-xs text-slate-500 font-medium">담양여자중학교 글로벌 역사·문화체험학습 운영위원회</div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-lg transition-colors shadow-xs active:scale-[0.98]"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
