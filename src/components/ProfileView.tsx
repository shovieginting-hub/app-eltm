import React from 'react';
import { ArrowLeft, Award, Flame, Shield } from 'lucide-react';
import { getGuideCharacter } from '../data/characters';
import { getBoutiqueItem } from '../data/boutiqueCatalog';
import type {
  AchievementRecord,
  CompletedPartRecord,
  CookieTransactionRecord,
  LearningHistoryRecord,
  PurchaseRecord,
  UserProfile,
} from '../types/vie';
import { GuideCharacterAvatar } from './GuideCharacterAvatar';
import { CookieIcon } from './TopicIllustration';

interface ProfileViewProps {
  profile: UserProfile;
  completedParts: CompletedPartRecord[];
  purchases: PurchaseRecord[];
  achievements: AchievementRecord[];
  transactions: CookieTransactionRecord[];
  history: LearningHistoryRecord[];
  onBackHome: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  completedParts,
  purchases,
  achievements,
  transactions,
  history,
  onBackHome,
}) => {
  const guide = getGuideCharacter(profile.guideCharacterId);
  const equippedLabels = Object.entries(profile.equippedOutfit)
    .filter(([, id]) => Boolean(id))
    .map(([slot, id]) => `${slot}: ${getBoutiqueItem(id)?.name || id}`);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      <div className="bg-gradient-to-r from-emerald-500 via-green-500 to-sky-500 rounded-[2rem] p-6 text-white shadow-[0_8px_0_#15803D]">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-sm font-extrabold text-slate-900 shadow-[0_3px_0_#D97706] mb-3 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Student Profile</h1>
        <p className="text-sm font-semibold text-emerald-50">
          V.I.E – ENGLISH LEARNING FOR KIDS · Your personal explorer card and cookie ledger.
        </p>
      </div>

      {/* Identity & Avatar Card */}
      <div className="bg-gradient-to-br from-sky-100 via-yellow-50 to-emerald-100 rounded-[2.25rem] border-4 border-yellow-300 shadow-[0_14px_38px_rgba(14,165,233,0.18)] p-6 sm:p-8 flex flex-col md:flex-row items-center md:items-start gap-8">
        <GuideCharacterAvatar
          characterId={profile.guideCharacterId}
          outfit={profile.equippedOutfit}
          size="lg"
          className="shrink-0 animate-vie-float"
        />

        <div className="flex-1 space-y-4 w-full text-center md:text-left">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {profile.displayName}
            </h2>
            <p className="text-sm font-bold text-slate-700 mt-0.5">{profile.email}</p>
            <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-mono text-white bg-sky-600 px-3.5 py-1.5 rounded-xl shadow-sm">
              <Shield className="w-3.5 h-3.5 text-yellow-300" />
              <span>UID: {profile.uid}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div className="rounded-3xl bg-sky-500 text-white p-4 shadow-[0_5px_0_#0284C7]">
              <div className="text-xs font-extrabold text-sky-100">Current Level</div>
              <div className="font-display text-xl font-extrabold tabular-nums mt-0.5">
                Level {profile.currentLevel}
              </div>
            </div>
            <div className="rounded-3xl bg-yellow-400 text-slate-900 p-4 shadow-[0_5px_0_#D97706]">
              <div className="text-xs font-extrabold text-amber-950">Cookies</div>
              <div className="font-display text-xl font-extrabold tabular-nums flex items-center gap-1.5 mt-0.5">
                <CookieIcon className="w-5 h-5" />
                <span>{profile.cookieBalance}</span>
              </div>
            </div>
            <div className="rounded-3xl bg-red-500 text-white p-4 shadow-[0_5px_0_#B91C1C]">
              <div className="text-xs font-extrabold text-red-100">Daily Streak</div>
              <div className="font-display text-xl font-extrabold tabular-nums flex items-center gap-1.5 mt-0.5">
                <Flame className="w-4 h-4 fill-yellow-300 text-yellow-300" />
                <span>{profile.streakCount} days</span>
              </div>
            </div>
            <div className="rounded-3xl bg-emerald-500 text-white p-4 shadow-[0_5px_0_#15803D]">
              <div className="text-xs font-extrabold text-emerald-100">Achievements</div>
              <div className="font-display text-xl font-extrabold tabular-nums flex items-center gap-1.5 mt-0.5">
                <Award className="w-4 h-4 text-yellow-300" />
                <span>{achievements.length}</span>
              </div>
            </div>
          </div>

          <div className="text-xs font-semibold text-slate-800 space-y-1.5 bg-white/85 rounded-2xl p-4 shadow-sm">
            <div>
              <strong className="text-slate-900">Guide Character:</strong> {guide.name} ({guide.species})
            </div>
            <div>
              <strong className="text-slate-900">Unlocked Levels:</strong>{' '}
              {profile.unlockedLevels.map((l) => `Level ${l}`).join(', ')}
            </div>
            <div>
              <strong className="text-slate-900">Completed Levels:</strong>{' '}
              {profile.completedLevels.length > 0
                ? profile.completedLevels.map((l) => `Level ${l}`).join(', ')
                : 'None yet'}
            </div>
            <div>
              <strong className="text-slate-900">Equipped Outfits:</strong>{' '}
              {equippedLabels.length > 0 ? equippedLabels.join(' · ') : 'Default starter gear'}
            </div>
            <div>
              <strong className="text-slate-900">Completed Parts:</strong> {completedParts.length} / 48 ·{' '}
              <strong className="text-slate-900">Owned Boutique Items:</strong> {purchases.length} ·{' '}
              <strong className="text-slate-900">Learning Sessions:</strong> {history.length}
            </div>
          </div>
        </div>
      </div>

      {/* Cookie Transaction Ledger */}
      <div className="bg-gradient-to-b from-yellow-100 to-amber-100 rounded-[2rem] border-4 border-yellow-300 shadow-[0_10px_0_#F59E0B] p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">Cookie Transaction History</h2>
        {transactions.length === 0 ? (
          <p className="text-sm font-bold text-amber-950">No cookie transactions recorded yet.</p>
        ) : (
          <div className="divide-y divide-amber-200 bg-white/85 rounded-2xl px-4">
            {transactions.slice(0, 20).map((tx) => (
              <div
                key={tx.txId}
                className="py-3.5 flex items-center justify-between gap-4 text-sm"
              >
                <div>
                  <div className="font-extrabold text-slate-900">{tx.description}</div>
                  <div className="text-xs font-semibold text-slate-600 capitalize">
                    {tx.type} · Balance after: {tx.balanceAfter} cookies
                  </div>
                </div>
                <div
                  className={`font-display text-base font-extrabold tabular-nums shrink-0 px-3 py-1 rounded-xl ${
                    tx.amount >= 0
                      ? 'bg-emerald-500 text-white'
                      : 'bg-red-500 text-white'
                  }`}
                >
                  {tx.amount >= 0 ? `+${tx.amount}` : tx.amount}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
