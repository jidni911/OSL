import { useEffect, useState } from 'react';
import { X, ArrowRight, Search, Check } from 'lucide-react';
import {
  BLOG_POSTS,
  NEWS_AND_EVENTS,
  LEADERSHIP,
  FULL_TEAM_MEMBERS,
  PRIVACY_CONTENT,
  CAREER_CONTENT,
  COMPANY_INFO,
} from '../data/siteData';
import { SafeImage } from './SafeImage';
import { MagneticButton } from './InteractiveFX';

export type ActiveModal =
  | { type: 'article'; index: number }
  | { type: 'news'; index: number }
  | { type: 'team'; member?: string }
  | { type: 'privacy' }
  | { type: 'career' }
  | null;

interface StandaloneModalsProps {
  modal: ActiveModal;
  onClose: () => void;
  onRequestDemo: (subject: string) => void;
}

export function StandaloneModals({ modal, onClose, onRequestDemo }: StandaloneModalsProps) {
  const [teamSearch, setTeamSearch] = useState('');

  useEffect(() => {
    if (!modal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [modal, onClose]);

  useEffect(() => {
    setTeamSearch('');
    if (modal?.type === 'team' && modal.member) {
      const targetId = `team-member-${modal.member.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
      window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
  }, [modal]);

  if (!modal) return null;

  const q = teamSearch.trim().toLowerCase();
  const filteredMembers = FULL_TEAM_MEMBERS.filter(
    (m) =>
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q) ||
      m.groupLabel.toLowerCase().includes(q) ||
      m.bio.toLowerCase().includes(q)
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
      <div
        className="scrim-surface absolute inset-0 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-2xl drawer-surface backdrop-blur-2xl border-l border-line text-ink h-full overflow-y-auto shadow-[0_0_80px_rgba(0,0,0,0.38)] flex flex-col animate-drawer-in">
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-20 drawer-surface backdrop-blur-xl border-b border-line px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
          <span className="text-xs font-semibold text-accent tracking-wide">
            {modal.type === 'article' && 'Article Reader'}
            {modal.type === 'news' && 'News & Milestone'}
            {modal.type === 'team' && 'Team Directory'}
            {modal.type === 'privacy' && 'Privacy Policy'}
            {modal.type === 'career' && 'Careers at Orange Solutions'}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="w-10 h-10 -mr-2 inline-flex items-center justify-center rounded-xl text-ink-muted hover:text-ink hover:bg-soft-hover transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ARTICLE READER */}
        {modal.type === 'article'
          ? (() => {
              const post = BLOG_POSTS[modal.index];
              if (!post) return null;
              return (
                <div className="flex-1 flex flex-col justify-between">
                  <article className="px-6 sm:px-8 py-8 space-y-6">
                    <div className="flex items-center gap-2 text-xs text-ink-muted">
                      <span>{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>By {post.author}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink leading-tight tracking-tight">
                      {post.title}
                    </h2>
                    <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-line bg-soft">
                      <SafeImage
                        src={post.image}
                        alt={post.title}
                        fallbackLabel={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="space-y-4 text-[15px] text-ink-soft leading-relaxed pt-2">
                      {post.body.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                    <div className="glass-card rounded-2xl p-5 space-y-2.5 mt-4">
                      <h3 className="text-sm font-display font-bold text-ink">Key Takeaways</h3>
                      <ul className="space-y-2">
                        {post.takeaways.map((point) => (
                          <li key={point} className="flex items-start gap-2.5 text-sm text-ink-soft">
                            <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>

                  <div className="sticky bottom-0 drawer-surface backdrop-blur-xl border-t border-line px-6 sm:px-8 py-4 flex items-center justify-between gap-3">
                    <MagneticButton
                      type="button"
                      onClick={() => {
                        onClose();
                        onRequestDemo(post.relatedProduct);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 rounded-xl transition-colors cursor-pointer btn-sheen"
                    >
                      <span>See {post.relatedProduct} Live</span>
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-3 text-sm font-medium text-ink hover:bg-soft-hover rounded-xl cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              );
            })()
          : null}

        {/* NEWS & EVENTS MODAL */}
        {modal.type === 'news'
          ? (() => {
              const item = NEWS_AND_EVENTS[modal.index];
              if (!item) return null;
              return (
                <div className="flex-1 px-6 sm:px-8 py-8 space-y-6">
                  <p className="text-xs font-semibold text-accent">{item.category}</p>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink leading-tight">
                    {item.title}
                  </h2>
                  <div className="rounded-2xl overflow-hidden border border-line bg-soft">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      fallbackLabel={item.category}
                      className="w-full h-auto max-h-[420px] object-cover"
                    />
                  </div>
                  <div className="space-y-4 text-[15px] text-ink-soft leading-relaxed">
                    {item.details.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  <div className="pt-4">
                    <MagneticButton
                      type="button"
                      onClick={() => {
                        onClose();
                        onRequestDemo('ZAB Brokerage');
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 rounded-xl transition-colors cursor-pointer btn-sheen"
                    >
                      <span>Talk to Our Team</span>
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>
                  </div>
                </div>
              );
            })()
          : null}

        {/* TEAM DIRECTORY MODAL */}
        {modal.type === 'team' ? (
          <div className="flex-1 px-6 sm:px-8 py-8 space-y-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink">
                Executive Leadership &amp; Full Engineering Team
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                All {LEADERSHIP.length + FULL_TEAM_MEMBERS.length} profiled leaders, developers, QA
                engineers, project managers, and specialists across Orange Solutions Ltd.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LEADERSHIP.map((leader) => (
                <div
                  key={leader.name}
                  className="flex items-start gap-4 p-4 rounded-2xl glass-card"
                >
                  <SafeImage
                    src={leader.photo}
                    alt={leader.name}
                    fallbackLabel={leader.name}
                    className="w-20 h-20 rounded-xl object-cover object-top border border-line bg-white shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-accent">{leader.role}</p>
                    <h3 className="font-display font-bold text-ink text-base mt-0.5 leading-tight">
                      {leader.name}
                    </h3>
                    <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">{leader.bio}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-line space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h3 className="text-sm font-display font-bold text-ink">
                  Developers &amp; Operations ({filteredMembers.length} of{' '}
                  {FULL_TEAM_MEMBERS.length})
                </h3>
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={teamSearch}
                    onChange={(e) => setTeamSearch(e.target.value)}
                    placeholder="Search name, role, or skill"
                    className="glass-input w-full h-9 pl-9 pr-3 text-xs rounded-xl"
                  />
                </div>
              </div>

              {filteredMembers.length === 0 ? (
                <div className="py-10 text-center rounded-2xl bg-soft border border-line-subtle text-sm text-ink-muted">
                  No team members matched “{teamSearch}”.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredMembers.map((member) => {
                    const isFocused = modal.member === member.name;
                    const memberId = `team-member-${member.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                    return (
                      <div
                        key={member.name}
                        id={memberId}
                        className={`flex items-start gap-4 p-4 rounded-2xl glass-card transition-colors ${
                          isFocused ? 'border-orange-500/60 bg-orange-500/5' : ''
                        }`}
                      >
                        <SafeImage
                          src={member.photo}
                          alt={member.name}
                          fallbackLabel={member.name}
                          className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover object-top border border-line bg-soft shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h4 className="font-display font-bold text-base text-ink leading-tight">
                              {member.name}
                            </h4>
                            <span className="text-[11px] font-medium text-ink-subtle">
                              {member.groupLabel}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-accent mt-0.5">{member.role}</p>
                          {member.bio ? (
                            <p className="text-xs sm:text-[13px] text-ink-soft mt-2 leading-relaxed">
                              {member.bio}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ) : null}

        {/* PRIVACY POLICY DRAWER */}
        {modal.type === 'privacy' ? (
          <div className="flex-1 px-6 sm:px-8 py-8 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink">
              Privacy Policy
            </h2>
            <p className="text-xs text-ink-muted">
              {COMPANY_INFO.name} · ISO 27001 Aligned Data Governance
            </p>
            <div className="space-y-4 text-[15px] text-ink-soft leading-relaxed">
              {PRIVACY_CONTENT.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="p-5 rounded-2xl glass-card text-sm text-ink-soft space-y-1.5">
              <p className="font-semibold text-ink">Privacy Inquiries</p>
              <p>Email: {COMPANY_INFO.primaryEmail}</p>
              <p>Address: {COMPANY_INFO.address}</p>
            </div>
          </div>
        ) : null}

        {/* CAREERS DRAWER */}
        {modal.type === 'career' ? (
          <div className="flex-1 px-6 sm:px-8 py-8 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink">
              Build enterprise software in Dhaka.
            </h2>
            <p className="text-[15px] text-ink-soft leading-relaxed">
              {CAREER_CONTENT.intro}
            </p>

            <div className="space-y-4">
              {CAREER_CONTENT.roles.map((role) => (
                <div key={role.title} className="p-5 rounded-2xl glass-card space-y-3">
                  <div>
                    <h3 className="font-display font-bold text-base text-ink">
                      {role.title}
                    </h3>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {role.department} · {role.location}
                    </p>
                  </div>
                  <p className="text-sm text-ink-soft leading-relaxed">{role.description}</p>
                  <ul className="space-y-1.5 pt-2 border-t border-line-subtle">
                    {role.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-xs text-ink-soft">
                        <Check className="w-3.5 h-3.5 text-accent mt-0.5 shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-2xl glass-panel text-ink-soft space-y-3">
              <p className="text-sm font-display font-semibold text-ink">Interested in joining?</p>
              <p className="text-xs text-ink-muted leading-relaxed">
                Send your CV or portfolio directly to our Dhaka office team via email.
              </p>
              <a
                href={`mailto:${COMPANY_INFO.primaryEmail}?subject=${encodeURIComponent(
                  'Career Application – Orange Solutions Ltd.'
                )}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 rounded-xl transition-colors btn-sheen"
              >
                <span>Email Application</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
