'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { PageHeader } from '@/components/ui/PageHeader';
import { SectionTag } from '@/components/ui/SectionTag';
import { MatchItem } from '@/types';
import { Calendar, MapPin, Shield, Ticket, X, ChevronRight, Clock, MessageCircle } from 'lucide-react';
import { useLocalResource } from '@/lib/use-local-resource';
import { DataState } from '@/components/ui/DataState';
import { getMatchState } from '@/lib/match-state';
import { useClubOverview } from '@/components/providers/ClubOverviewProvider';
import { getWhatsAppNumber } from '@/lib/public-links';
import Reveal from '@/components/ui/Reveal';

function MatchCard({
  match,
  ticketingAvailable,
  onTicket,
  onResume,
}: {
  match: MatchItem;
  ticketingAvailable: boolean;
  onTicket: (m: MatchItem) => void;
  onResume: (m: MatchItem) => void;
}) {
  const matchState = getMatchState(match, new Date());
  const isFinished = matchState === 'FINISHED';

  const dateObj = new Date(match.date);
  const formattedDate = dateObj
    .toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Douala' })
    .toUpperCase();
  const formattedTime = match.timeKnown === false
    ? '14H'
    : dateObj.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Douala' });

  const parts = (match.competition || '').split('·').map((part) => part.trim());
  const competitionTitle = parts[0]?.toUpperCase() || 'COMPÉTITION NON COMMUNIQUÉE';
  const matchDayText = parts.at(-1)?.toUpperCase() || '';

  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="flex flex-col gap-2 border-b border-gray-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="truncate font-display text-xs font-extrabold uppercase tracking-wide text-gray-900">{competitionTitle}</p>
          <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-[#008751]">{matchDayText}</p>
        </div>
        <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-gray-500">{formattedDate}</span>
      </div>

      <div className="flex items-center justify-center gap-3 px-4 py-5 sm:gap-5">
        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 text-right">
          <span className="truncate font-display text-xs font-extrabold uppercase text-gray-900 sm:text-sm">{match.homeTeam}</span>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#008751]/10">
            {match.homeLogo ? <img src={match.homeLogo} alt="" className="h-6 w-6 object-contain" /> : <Shield className="h-4 w-4 text-[#008751]" />}
          </div>
        </div>

        <div className="flex min-w-[76px] items-center justify-center rounded-lg bg-[color:var(--nfc-yellow)] px-3 py-2 text-center font-display text-sm font-extrabold text-[#0c130e] sm:min-w-[88px] sm:text-lg">
          {match.isBye ? 'EXEMPT' : isFinished && match.homeScore == null && match.awayScore == null
            ? <span className="text-[10px]">RÉSULTAT EN ATTENTE</span>
            : isFinished ? `${match.homeScore} - ${match.awayScore}` : formattedTime}
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-2 text-left">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100">
            {match.awayLogo ? <img src={match.awayLogo} alt="" className="h-6 w-6 object-contain" /> : <Shield className="h-4 w-4 text-gray-500" />}
          </div>
          <span className="truncate font-display text-xs font-extrabold uppercase text-gray-900 sm:text-sm">{match.awayTeam}</span>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-gray-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-500">
          <MapPin className="h-3.5 w-3.5 text-[#008751]" />
          {match.stadium || 'Stade non communiqué'}
        </span>
        {matchState === 'UPCOMING' && ticketingAvailable ? (
          <button onClick={() => onTicket(match)} className="text-left text-[10px] font-extrabold uppercase tracking-wider text-[#008751] hover:text-[#005c37] sm:text-right">
            Acheter une place
          </button>
        ) : isFinished && match.homeScore != null && match.awayScore != null ? (
          <button onClick={() => onResume(match)} className="text-left text-[10px] font-extrabold uppercase tracking-wider text-gray-700 hover:text-[#008751] sm:text-right">
            Résumé du match
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default function CalendrierPage() {
  const [filterTab, setFilterTab] = useState<'TOUS' | 'A_VENIR' | 'TERMINES'>('TOUS');
  const { data: matches = [], status, error, retry, updatedAt } = useLocalResource<MatchItem[]>('matches');
  const [selectedMatch, setSelectedMatch] = useState<MatchItem | null>(null);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const { data: clubOverview } = useClubOverview();
  const whatsappBilletterie = getWhatsAppNumber(
    clubOverview?.settings.whatsappBilletterie || process.env.NEXT_PUBLIC_WHATSAPP_BILLETTERIE,
  );

  const [ticketForm, setTicketForm] = useState({
    nomComplet: '',
    telephone: '',
    nbPlaces: '1',
  });

  const filteredMatches = matches.filter((match) => {
    if (filterTab === 'A_VENIR') return match.status === 'PROGRAMME' && new Date(match.date).getTime() > Date.now();
    if (filterTab === 'TERMINES') return match.status === 'TERMINE';
    return true;
  });

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMatch) return;

    const message = encodeURIComponent(
      `Bonjour, je souhaite réserver ${ticketForm.nbPlaces} billet(s) pour le match :\n` +
      `🏟 ${selectedMatch.homeTeam} vs ${selectedMatch.awayTeam}\n` +
      `📅 ${new Date(selectedMatch.date).toLocaleString('fr-FR')}\n` +
      `📍 ${selectedMatch.stadium}\n` +
      '\n' +
      `Nom : ${ticketForm.nomComplet}\n` +
      `Téléphone : ${ticketForm.telephone}`
    );

    if (!whatsappBilletterie) return;
    window.open(`https://wa.me/${whatsappBilletterie}?text=${message}`, '_blank');
    setIsTicketModalOpen(false);
  };

  return (
    <div className="bg-[#f7f8f7] text-[#1f2937] font-sans space-y-6 sm:space-y-12 pb-16">

      

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">

        {/* ONGLETS FILTRE */}
        <div className="flex flex-wrap justify-center gap-1.5 border-b border-gray-200 pb-3">
          {[
            { key: 'TOUS', label: 'Tous les Matchs' },
            { key: 'A_VENIR', label: 'Prochaines Affiches' },
            { key: 'TERMINES', label: 'Résultats Passés' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilterTab(tab.key as any)}
              className={`px-3 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-xs font-display font-bold tracking-wider transition-all duration-200 ${
                filterTab === tab.key
                  ? 'bg-[#008751] text-white shadow-sm'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-[#008751] hover:text-[#008751]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* LISTE DES MATCHS */}
        <div className="space-y-3 sm:space-y-4">
          <SectionTag label={`${filteredMatches.length} match${filteredMatches.length > 1 ? 's' : ''} affiché${filteredMatches.length > 1 ? 's' : ''}`} />
          <DataState
            status={status}
            error={error}
            onRetry={retry}
            updatedAt={updatedAt}
            emptyMessage="Aucun match publié pour le moment."
            skeleton={<div className="h-40 animate-pulse rounded-xl bg-white" />}
          >
            {filteredMatches.length > 0 ? (
              <div className="space-y-2.5 sm:space-y-3">
                {filteredMatches.map((match, index) => (
                  <Reveal key={match.id} delay={(index % 4) * 70}>
                    <MatchCard
                      match={match}
                      ticketingAvailable={Boolean(whatsappBilletterie)}
                      onTicket={(m) => { setSelectedMatch(m); setIsTicketModalOpen(true); }}
                      onResume={(m) => { setSelectedMatch(m); setIsResumeModalOpen(true); }}
                    />
                  </Reveal>
                ))}
              </div>
            ) : <p role="status" className="py-6 text-center text-sm text-gray-600">Aucun match dans cette catégorie.</p>}
          </DataState>
        </div>

        {/* INFOS BILLETTERIE */}
        {whatsappBilletterie && (
        <div className="bg-[#0c130e] text-white p-4 sm:p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#008751]/20 flex items-center justify-center rounded-xl shrink-0">
              <MessageCircle className="w-5 h-5 text-[#008751]" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-sm">BILLETTERIE VIA WHATSAPP</h4>
              <p className="text-xs text-gray-400 mt-0.5">Réservez votre place directement par message. Réponse rapide garantie.</p>
            </div>
          </div>
          <a
            href={`https://wa.me/${whatsappBilletterie}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-yellow text-xs shrink-0 flex items-center gap-2 py-2.5 px-4"
          >
            <MessageCircle className="w-4 h-4" />
            CONTACTER LA BILLETTERIE
          </a>
        </div>
        )}

      </div>

      {/* MODALS */}
      {isTicketModalOpen && selectedMatch && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 animate-fade-in"
          onClick={() => setIsTicketModalOpen(false)}
        >
          <div
            className="bg-white max-w-lg w-full p-4 sm:p-6 space-y-4 rounded-xl shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <span className="section-tag">BILLETTERIE OFFICIELLE</span>
                <h3 className="font-display font-bold text-gray-900 text-sm">
                  RÉSERVATION NFC — STADE MUNICIPAL
                </h3>
              </div>
              <button onClick={() => setIsTicketModalOpen(false)} className="p-1 hover:bg-gray-100 text-gray-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 bg-[#f7f8f7] border border-gray-200 text-xs text-gray-600 space-y-1 font-mono rounded-lg">
              <p><strong className="text-gray-900">Rencontre :</strong> {selectedMatch.homeTeam} vs {selectedMatch.awayTeam}</p>
              <p><strong className="text-gray-900">Stade :</strong> {selectedMatch.stadium}</p>
              <p><strong className="text-gray-900">Date :</strong> {new Date(selectedMatch.date).toLocaleString('fr-FR', { timeZone: 'Africa/Douala' })}</p>
            </div>

            <form onSubmit={handleTicketSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-700 uppercase font-display">Nom Complet *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Ousmane Bello"
                  className="form-input text-xs"
                  value={ticketForm.nomComplet}
                  onChange={(e) => setTicketForm((p) => ({ ...p, nomComplet: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase font-display">WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+237 6..."
                    className="form-input text-xs"
                    value={ticketForm.telephone}
                    onChange={(e) => setTicketForm((p) => ({ ...p, telephone: e.target.value }))}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 uppercase font-display">Places *</label>
                  <select
                    className="form-input text-xs"
                    value={ticketForm.nbPlaces}
                    onChange={(e) => setTicketForm((p) => ({ ...p, nbPlaces: e.target.value }))}
                  >
                    {['1', '2', '3', '4', '5', '6+'].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="btn-yellow w-full py-2.5 text-xs justify-center font-bold flex items-center gap-2 mt-2"
              >
                <MessageCircle className="w-4 h-4" />
                CONTINUER SUR WHATSAPP &rarr;
              </button>
            </form>
          </div>
        </div>
      )}

      {isResumeModalOpen && selectedMatch && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 animate-fade-in"
          onClick={() => setIsResumeModalOpen(false)}
        >
          <div
            className="bg-white max-w-lg w-full p-4 sm:p-6 shadow-2xl animate-fade-in-up space-y-4 rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="font-display font-bold text-gray-900 text-sm">RÉSUMÉ DU MATCH</h3>
              <button onClick={() => setIsResumeModalOpen(false)} className="p-1 hover:bg-gray-100 text-gray-500">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#0c130e] text-white p-4 text-center space-y-2 rounded-lg">
              <p className="text-xs text-gray-400 font-mono">{selectedMatch.competition}</p>
              <div className="font-display text-xl font-extrabold">
                <span>{selectedMatch.homeTeam}</span>
                <span className="mx-3 text-[color:var(--nfc-yellow)]">{selectedMatch.homeScore} - {selectedMatch.awayScore}</span>
                <span>{selectedMatch.awayTeam}</span>
              </div>
            </div>

            {selectedMatch.summary && (
              <p className="text-xs text-gray-600 leading-relaxed">{selectedMatch.summary}</p>
            )}

            <button onClick={() => setIsResumeModalOpen(false)} className="btn-dark w-full text-xs py-2 justify-center">
              FERMER
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
