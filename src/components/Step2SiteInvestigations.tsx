import React, { useState, useRef } from 'react';
import {
  MapPin,
  Camera,
  Upload,
  Link,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Image as ImageIcon,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { ReportData, SiteInvestigation } from '../types';

interface Step2SiteInvestigationsProps {
  data: ReportData;
  onChange: (updater: (prev: ReportData) => ReportData) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const Step2SiteInvestigations: React.FC<Step2SiteInvestigationsProps> = ({
  data,
  onChange,
  onNext,
  onPrev
}) => {
  const [selectedSiteId, setSelectedSiteId] = useState<string>(
    data.sites.length > 0 ? data.sites[0].id : ''
  );
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedSite =
    data.sites.find((s) => s.id === selectedSiteId) || data.sites[0];

  const handleUpdateSite = (field: keyof SiteInvestigation, value: any) => {
    onChange((prev) => {
      const nextSites = prev.sites.map((s) => {
        if (s.id === selectedSiteId) {
          return { ...s, [field]: value };
        }
        return s;
      });
      return {
        ...prev,
        sites: nextSites
      };
    });
  };

  // Image Upload handler (Base64 file reading)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('사진 용량이 너무 큽니다. 5MB 이하의 이미지를 업로드해 주세요.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleUpdateSite('imageUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddNewSite = () => {
    const newId = `site-custom-${Date.now()}`;
    const newSite: SiteInvestigation = {
      id: newId,
      day: 1,
      siteName: '새로운 탐방지 조사',
      koreanName: '탐방지 명칭',
      category: '역사·독립운동',
      summary: '',
      historicalSignificance: '',
      mustSeePoints: '',
      visitTipsAndSafety: '',
      imageUrl: '',
      imageCaption: '',
      sources: '국가보훈부 국외독립운동유적지 포털'
    };

    onChange((prev) => ({
      ...prev,
      sites: [...prev.sites, newSite]
    }));
    setSelectedSiteId(newId);
  };

  const handleDeleteSite = (siteId: string) => {
    if (data.sites.length <= 1) {
      alert('최소 1개 이상의 탐방지가 필요합니다.');
      return;
    }
    if (window.confirm('이 탐방지 조사 카드를 삭제하시겠습니까?')) {
      onChange((prev) => ({
        ...prev,
        sites: prev.sites.filter((s) => s.id !== siteId)
      }));
      if (selectedSiteId === siteId) {
        const remaining = data.sites.filter((s) => s.id !== siteId);
        setSelectedSiteId(remaining[0]?.id || '');
      }
    }
  };

  // Filter sites
  const filteredSites = data.sites.filter((s) => {
    if (filterCategory === 'all') return true;
    return s.category === filterCategory;
  });

  const categories = ['all', '역사·독립운동', '전통·문화', '현대·미래', '글로벌·체험'];

  const completedCount = data.sites.filter(
    (s) => s.summary && s.historicalSignificance && s.imageUrl && s.sources
  ).length;

  return (
    <div className="space-y-6">
      {/* Step Introduction Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-2.5 py-0.5 bg-indigo-600 text-white text-xs font-bold rounded-md">
                2차시 과제
              </span>
              <span className="text-indigo-700 font-semibold text-xs">
                방문지별 심층 자료 조사 & 사진 첨부 (수행평가 과제 2)
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              상하이 탐방지별 역사·문화 사전 조사 보고서 📸
            </h2>
            <p className="text-slate-600 text-sm mt-1 leading-relaxed">
              각 답사지의 역사적 배경, 문화적 가치, 관람 포인트를 명료하게 정리하고, 현장 사진을 첨부한 뒤 <strong>출처를 명확히 기록(쓰기 윤리 준수)</strong>하세요.
            </p>
          </div>

          <div className="text-right shrink-0 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">조사 완료율</div>
            <div className="text-lg font-extrabold text-indigo-700">
              {completedCount} / {data.sites.length}곳
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden border border-slate-200/60">
          <div
            className="bg-indigo-600 h-full rounded-full transition-all duration-300"
            style={{ width: `${(completedCount / data.sites.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Destination Navigation Sidebar */}
        <div className="lg:col-span-4 space-y-3">
          {/* Category Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-3 py-1.5 rounded-lg font-bold whitespace-nowrap transition-colors border ${
                  filterCategory === cat
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat === 'all' ? '전체 보기' : cat}
              </button>
            ))}
          </div>

          {/* Site Cards List */}
          <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
            {filteredSites.map((site) => {
              const isSelected = site.id === selectedSiteId;
              const hasPhoto = !!site.imageUrl;
              const isFilled = !!(site.summary && site.historicalSignificance && site.sources);

              return (
                <div
                  key={site.id}
                  onClick={() => setSelectedSiteId(site.id)}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-indigo-50/80 border-indigo-300 ring-2 ring-indigo-500/20 shadow-xs'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="px-2 py-0.5 bg-indigo-100 text-indigo-800 text-[10px] font-bold rounded-md">
                          {site.day}일차
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                          {site.category}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-800 text-sm truncate">{site.siteName}</h4>
                      {site.chineseName && (
                        <p className="text-[11px] text-slate-400 truncate">{site.chineseName}</p>
                      )}
                    </div>

                    <div className="flex flex-col items-end shrink-0 gap-1">
                      {isFilled && hasPhoto ? (
                        <span className="text-emerald-700 flex items-center gap-0.5 text-[10px] font-bold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                          <CheckCircle2 className="w-3 h-3" /> 완료
                        </span>
                      ) : (
                        <span className="text-amber-700 flex items-center gap-0.5 text-[10px] font-bold bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                          <AlertCircle className="w-3 h-3" /> 작성중
                        </span>
                      )}
                      {hasPhoto && (
                        <span className="text-[10px] text-slate-400 flex items-center gap-0.5">
                          <Camera className="w-3 h-3 text-indigo-500" /> 사진첨부
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={handleAddNewSite}
            className="w-full py-2.5 bg-white hover:bg-slate-50 text-indigo-600 text-xs font-bold rounded-xl border border-dashed border-indigo-200 transition-colors flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Plus className="w-4 h-4" /> 새로운 탐방지 직접 추가하기
          </button>
        </div>

        {/* Right Side: Detailed Site Editor */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
          {selectedSite ? (
            <>
              {/* Site Header Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-xs">
                    {selectedSite.day}일차 탐방지
                  </span>
                  <select
                    value={selectedSite.category}
                    onChange={(e) => handleUpdateSite('category', e.target.value)}
                    className="text-xs font-semibold px-2.5 py-1 border border-slate-200 rounded-lg bg-slate-50 focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none"
                  >
                    <option value="역사·독립운동">역사·독립운동</option>
                    <option value="전통·문화">전통·문화</option>
                    <option value="현대·미래">현대·미래</option>
                    <option value="글로벌·체험">글로벌·체험</option>
                  </select>
                </div>

                <button
                  onClick={() => handleDeleteSite(selectedSite.id)}
                  className="text-xs text-rose-500 hover:text-rose-700 flex items-center gap-1 font-semibold hover:bg-rose-50 px-2.5 py-1 rounded-lg transition-colors border border-transparent hover:border-rose-100"
                >
                  <Trash2 className="w-3.5 h-3.5" /> 이 탐방지 삭제
                </button>
              </div>

              {/* Title & Korean/Chinese Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                    탐방지 명칭 (한국어 표기)
                  </label>
                  <input
                    type="text"
                    value={selectedSite.siteName}
                    onChange={(e) => handleUpdateSite('siteName', e.target.value)}
                    className="w-full text-sm font-bold px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none text-slate-800 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                    현지 명칭 / 한자 (선택)
                  </label>
                  <input
                    type="text"
                    value={selectedSite.chineseName || ''}
                    onChange={(e) => handleUpdateSite('chineseName', e.target.value)}
                    placeholder="예: 鲁迅公园 / 梅轩纪念馆"
                    className="w-full text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none text-slate-700 transition-all"
                  />
                </div>
              </div>

              {/* Photo Upload & Preview Section */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Camera className="w-4 h-4 text-indigo-600" />
                    <span className="text-xs font-bold text-slate-800">
                      탐방지 사진 첨부 (필수 과제 요소)
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    직접 찍은 사진 또는 사전 조사 이미지 등록
                  </span>
                </div>

                {selectedSite.imageUrl ? (
                  <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-3.5 rounded-lg border border-slate-200 shadow-xs">
                    <img
                      src={selectedSite.imageUrl}
                      alt={selectedSite.siteName}
                      className="w-full sm:w-48 h-32 object-cover rounded-lg border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 w-full space-y-2">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                          📸 사진 캡션(설명)
                        </label>
                        <input
                          type="text"
                          value={selectedSite.imageCaption || ''}
                          onChange={(e) => handleUpdateSite('imageCaption', e.target.value)}
                          placeholder="예: 루쉰공원 내 윤봉길 의사 기념관 전경"
                          className="w-full text-xs px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none"
                        />
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg font-bold transition-colors border border-slate-200"
                        >
                          다른 사진으로 변경
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateSite('imageUrl', '')}
                          className="text-xs text-rose-500 hover:text-rose-700 font-semibold px-2 py-1 transition-colors"
                        >
                          사진 삭제
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-200 rounded-xl bg-white text-center hover:border-indigo-400 hover:bg-indigo-50/20 transition-all">
                    <ImageIcon className="w-8 h-8 text-slate-400 mb-2" />
                    <p className="text-xs font-bold text-slate-700 mb-1">
                      이곳에 사진을 첨부해 주세요
                    </p>
                    <p className="text-[11px] text-slate-500 mb-3">
                      JPG, PNG, WebP 파일 지원 (최대 5MB)
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 shadow-xs active:scale-[0.98]"
                      >
                        <Upload className="w-3.5 h-3.5" /> 내 PC에서 사진 업로드
                      </button>
                    </div>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>

              {/* 1. 한 줄 요약 */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  1. 탐방지 한 줄 핵심 요약 (Summary)
                </label>
                <input
                  type="text"
                  value={selectedSite.summary}
                  onChange={(e) => handleUpdateSite('summary', e.target.value)}
                  placeholder="예: 1932년 윤봉길 의사가 조국 독립의 의지를 전 세계에 떨친 숭고한 의거 현장입니다."
                  className="w-full text-xs sm:text-sm px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none leading-relaxed transition-all"
                />
              </div>

              {/* 2. 역사·문화적 의의 및 배경 */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  2. 역사적 배경 및 문화적 의의 (Historical & Cultural Significance)
                </label>
                <textarea
                  rows={3}
                  value={selectedSite.historicalSignificance}
                  onChange={(e) => handleUpdateSite('historicalSignificance', e.target.value)}
                  placeholder="이곳이 왜 역사적·문화적으로 중요한지 구체적인 배경과 인물, 사건을 서술하세요."
                  className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none leading-relaxed resize-none transition-all"
                />
              </div>

              {/* 3. 핵심 볼거리 및 탐방 포인트 */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  3. 핵심 볼거리 및 관람 포인트 (Must-See Highlights)
                </label>
                <textarea
                  rows={2}
                  value={selectedSite.mustSeePoints}
                  onChange={(e) => handleUpdateSite('mustSeePoints', e.target.value)}
                  placeholder="현장에서 꼭 눈여겨보아야 할 주요 유물, 건축 양식, 조형물 등을 정리하세요."
                  className="w-full text-xs sm:text-sm p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none leading-relaxed resize-none transition-all"
                />
              </div>

              {/* 4. 관람 팁 및 안전 수칙 */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  4. 사전 관람 팁 & 안전 유의사항 (Tips & Safety)
                </label>
                <input
                  type="text"
                  value={selectedSite.visitTipsAndSafety}
                  onChange={(e) => handleUpdateSite('visitTipsAndSafety', e.target.value)}
                  placeholder="예: 내부 플래시 촬영 금지, 좁은 계단 이동 시 주의, 정숙 유지"
                  className="w-full text-xs sm:text-sm px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
                />
              </div>

              {/* 5. 참고자료 및 출처 (쓰기 윤리 준수) */}
              <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
                <div className="flex items-center gap-1.5 text-indigo-900 font-bold text-xs mb-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                  <span>5. 자료 출처 및 참고문헌 표기 [쓰기 윤리 성취기준 필수 항목]</span>
                </div>
                <input
                  type="text"
                  value={selectedSite.sources}
                  onChange={(e) => handleUpdateSite('sources', e.target.value)}
                  placeholder="예: 국가보훈부 국외독립운동유적지 포털, 백범일지, 두산백과 등"
                  className="w-full text-xs px-3 py-2 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none bg-white text-slate-800 transition-all"
                />
              </div>
            </>
          ) : (
            <div className="py-20 text-center text-slate-400">
              탐방지를 선택하거나 새로운 탐방지를 추가해 주세요.
            </div>
          )}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={onPrev}
          className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg transition-colors flex items-center gap-1.5 border border-slate-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>1단계로 돌아가기</span>
        </button>

        <button
          onClick={onNext}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-sm transition-all flex items-center gap-2 active:scale-[0.98]"
        >
          <span>3단계: '의(義)' 논술문 작성하기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
