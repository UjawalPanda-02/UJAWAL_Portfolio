import React, { useEffect, useMemo, useState } from 'react';
import { profile } from '../data/siteData';
import Icon from './Icons';

function formatDate(value) {
  if (!value) return 'Recently updated';
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(new Date(value));
}

function RepoCard({ repo, index }) {
  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 9}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 11}deg`);
  };
  const resetTilt = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <article
      className="repo-card tilt-surface reveal"
      style={{ '--card-index': index, '--reveal-index': index % 8 }}
      onPointerMove={onPointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="repo-card-top">
        <span className="repo-symbol"><Icon name="github" size={19} /></span>
        <span className="repo-visibility">{repo.archived ? 'ARCHIVED' : repo.fork ? 'FORK' : 'PUBLIC REPOSITORY'}</span>
        <a href={repo.html_url} target="_blank" rel="noreferrer" aria-label={`Open ${repo.name} on GitHub`} className="repo-open"><Icon name="external" size={16} /></a>
      </div>
      <div className="repo-card-body">
        <h3>{repo.name.replaceAll('-', ' ')}</h3>
        <p>{repo.description || 'An experiment, project or code repository. Open it on GitHub to explore the source.'}</p>
        <div className="repo-card-meta">
          <span>{repo.language || 'Code'}</span>
          <span><Icon name="star" size={13} /> {repo.stargazers_count}</span>
          <span><Icon name="git-branch" size={13} /> {repo.forks_count}</span>
        </div>
      </div>
      <div className="repo-card-footer"><span>UPDATED {formatDate(repo.updated_at)}</span><a href={repo.html_url} target="_blank" rel="noreferrer">VIEW REPOSITORY <Icon name="arrow" size={14} /></a></div>
    </article>
  );
}

export default function GitHubShowcase({ compact = false }) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [language, setLanguage] = useState('All');

  useEffect(() => {
    const controller = new AbortController();
    async function loadRepos() {
      try {
        const collected = [];
        let page = 1;
        let keepGoing = true;
        while (keepGoing && page <= 5) {
          const response = await fetch(`https://api.github.com/users/UjawalPanda-02/repos?sort=updated&per_page=100&page=${page}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          });
          if (!response.ok) throw new Error(response.status === 403 ? 'GitHub rate limit reached. Please open the profile to see the repositories.' : 'GitHub repositories could not be loaded right now.');
          const batch = await response.json();
          collected.push(...batch);
          keepGoing = batch.length === 100;
          page += 1;
        }
        setRepos(collected.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)));
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Unable to connect to GitHub.');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadRepos();
    return () => controller.abort();
  }, []);

  const languages = useMemo(() => ['All', ...new Set(repos.map((repo) => repo.language).filter(Boolean).sort())], [repos]);
  const visibleRepos = useMemo(() => language === 'All' ? repos : repos.filter((repo) => repo.language === language), [repos, language]);

  return (
    <section className={`github-showcase chapter chapter--aurora ${compact ? 'github-showcase--compact' : ''}`}>
      <div className="github-showcase-head reveal">
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" /> BUILT IN PUBLIC</p>
          <h2>Code, experiments <em>& open-source work.</em></h2>
          <p className="github-showcase-copy">A live window into my public GitHub repositories, refreshed directly from GitHub.</p>
        </div>
        <a className="github-profile-link" href={profile.github} target="_blank" rel="noreferrer">Explore GitHub <Icon name="arrow" size={16} /></a>
      </div>

      {loading && <div className="repo-state"><span className="repo-loader" /> Fetching public repositories from GitHub…</div>}
      {!loading && error && <div className="repo-state repo-state--error"><p>{error}</p><a href={profile.github} target="_blank" rel="noreferrer" className="text-link">Open GitHub profile <Icon name="external" size={15} /></a></div>}
      {!loading && !error && repos.length === 0 && <div className="repo-state">No public repositories were returned. Visit GitHub to see the profile.</div>}
      {!loading && !error && repos.length > 0 && <>
        <div className="github-toolbar"><span>{String(repos.length).padStart(2, '0')} PUBLIC REPOSITORIES</span><label>FILTER BY LANGUAGE<select value={language} onChange={(event) => setLanguage(event.target.value)}>{languages.map((item) => <option value={item} key={item}>{item}</option>)}</select></label></div>
        <div className="repo-grid">{visibleRepos.map((repo, index) => <RepoCard key={repo.id} repo={repo} index={index} />)}</div>
        {visibleRepos.length === 0 && <div className="repo-state">No repositories match this language filter.</div>}
      </>}
    </section>
  );
}
