import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

/* ═══════════════════════════════════════════
   STATUS CONFIG
   ═══════════════════════════════════════════ */
const STATUS = {
    opérationnel: {
        label: 'Opérationnel',
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-1 ring-emerald-500/20',
        dot: 'bg-emerald-500',
        dotPulse: true,
        bar: 'bg-emerald-500',
        icon: 'fa-circle-check',
        iconColor: 'text-emerald-500',
        cardBorder: 'border-slate-200 hover:border-emerald-300',
        cardGlow: 'hover:shadow-emerald-500/10',
        topBar: 'bg-emerald-500',
        text: 'Fonctionnement normal',
        textColor: 'text-emerald-600',
    },
    en_panne: {
        label: 'En Panne',
        badge: 'bg-rose-50 text-rose-700 border-rose-200 ring-1 ring-rose-500/20',
        dot: 'bg-rose-500',
        dotPulse: true,
        bar: 'bg-rose-500',
        icon: 'fa-circle-xmark',
        iconColor: 'text-rose-500',
        cardBorder: 'border-rose-200 hover:border-rose-400',
        cardGlow: 'hover:shadow-rose-500/10',
        topBar: 'bg-rose-500',
        text: 'Intervention requise',
        textColor: 'text-rose-600',
    },
    en_maintenance: {
        label: 'Maintenance',
        badge: 'bg-amber-50 text-amber-700 border-amber-200 ring-1 ring-amber-500/20',
        dot: 'bg-amber-500',
        dotPulse: false,
        bar: 'bg-amber-400',
        icon: 'fa-screwdriver-wrench',
        iconColor: 'text-amber-500',
        cardBorder: 'border-amber-200 hover:border-amber-400',
        cardGlow: 'hover:shadow-amber-500/10',
        topBar: 'bg-amber-400',
        text: 'En cours de maintenance',
        textColor: 'text-amber-600',
    },
};

const getStatus = (statut) => STATUS[statut] ?? {
    label: statut ?? 'Inconnu',
    badge: 'bg-slate-50 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
    dotPulse: false,
    bar: 'bg-slate-400',
    icon: 'fa-circle-question',
    iconColor: 'text-slate-400',
    cardBorder: 'border-slate-200 hover:border-slate-300',
    cardGlow: 'hover:shadow-slate-500/10',
    topBar: 'bg-slate-400',
    text: 'Statut inconnu',
    textColor: 'text-slate-500',
};

/* ═══════════════════════════════════════════
   MACHINE CARD
   ═══════════════════════════════════════════ */
const MachineCard = ({ machine, onClick }) => {
    const s = getStatus(machine.statut);

    return (
        <div
            onClick={onClick}
            className={`group relative bg-white rounded-2xl border shadow-sm hover:shadow-lg ${s.cardBorder} ${s.cardGlow} transition-all duration-300 cursor-pointer overflow-hidden hover:-translate-y-1`}
        >
            {/* Top accent bar */}
            <div className={`h-1 w-full ${s.topBar}`} />

            <div className="p-6">
                {/* Header row */}
                <div className="flex items-start justify-between gap-3 mb-5">
                    {/* Machine icon + info */}
                    <div className="flex items-center gap-3.5 min-w-0">
                        <div className={`w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                            <i className={`fa-solid fa-industry text-lg ${s.iconColor}`} aria-hidden="true"></i>
                        </div>
                        <div className="min-w-0">
                            <h3 className="font-bold text-base text-slate-900 truncate group-hover:text-green-700 transition-colors">
                                {machine.nom}
                            </h3>
                            <p className="text-xs text-slate-400 font-mono mt-0.5">
                                <i className="fa-solid fa-hashtag text-[9px] mr-0.5"></i>
                                {String(machine.id).padStart(3, '0')}
                            </p>
                        </div>
                    </div>

                    {/* Status badge */}
                    <span className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${s.badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${s.dot} ${s.dotPulse ? 'animate-pulse' : ''}`} />
                        {s.label}
                    </span>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 rounded-xl px-3 py-2.5 mb-5 border border-slate-100">
                    <i className="fa-solid fa-location-dot text-xs text-slate-400" aria-hidden="true"></i>
                    <span className="truncate font-medium">{machine.emplacement || 'Emplacement non défini'}</span>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                        <i className={`fa-solid ${s.icon} text-xs ${s.iconColor}`} aria-hidden="true"></i>
                        <span className={`text-xs font-semibold ${s.textColor}`}>{s.text}</span>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-green-600 flex items-center justify-center transition-all duration-300">
                        <i className="fa-solid fa-arrow-right text-xs text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" aria-hidden="true"></i>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════
   STAT CARD
