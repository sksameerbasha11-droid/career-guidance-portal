import { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  Briefcase,
  Check,
  Edit3,
  GraduationCap,
  Layers,
  PlayCircle,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
  X
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { TAG_LABELS } from '../utils/formatters';

const ADMIN_TABS = [
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'careers', label: 'Careers', icon: Briefcase },
  { id: 'skills', label: 'Skills', icon: Layers },
  { id: 'pathways', label: 'Pathways', icon: GraduationCap },
  { id: 'opportunities', label: 'Opportunities', icon: ShieldCheck },
  { id: 'resources', label: 'Resources', icon: PlayCircle }
];

const INTEREST_TAG_KEYS = Object.keys(TAG_LABELS);

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('analytics');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const [analytics, setAnalytics] = useState(null);
  const [careers, setCareers] = useState([]);
  const [skills, setSkills] = useState([]);
  const [pathways, setPathways] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [resources, setResources] = useState([]);
  const [oppStatusFilter, setOppStatusFilter] = useState('all');

  // Form states for CRUD modals/drawers
  const [editingCareer, setEditingCareer] = useState(null);
  const [careerForm, setCareerForm] = useState({
    title: '',
    industry: 'Technology & AI',
    description: '',
    daily_responsibilities_text: '',
    work_environment: '',
    salary_range: '',
    growth_outlook: '',
    interest_tags: [],
    skills: []
  });

  const [editingSkill, setEditingSkill] = useState(null);
  const [skillForm, setSkillForm] = useState({
    name: '',
    category: 'technical',
    level: 'foundational',
    description: '',
    career_ids: []
  });

  const [editingPathway, setEditingPathway] = useState(null);
  const [pathwayForm, setPathwayForm] = useState({
    name: '',
    type: 'degree',
    duration: '',
    entrance_requirements: '',
    region_availability: '',
    education_stage: 'Class 12',
    career_ids: []
  });

  const [editingOpp, setEditingOpp] = useState(null);
  const [oppForm, setOppForm] = useState({
    title: '',
    company: '',
    type: 'internship',
    location: '',
    link: '',
    stipend_or_salary: '',
    career_id: '',
    status: 'approved',
    source: 'curated'
  });

  const [showCareerForm, setShowCareerForm] = useState(false);
  const [showSkillForm, setShowSkillForm] = useState(false);
  const [showPathwayForm, setShowPathwayForm] = useState(false);
  const [showOppForm, setShowOppForm] = useState(false);
  const [showResourceForm, setShowResourceForm] = useState(false);
  const [editingResource, setEditingResource] = useState(null);
  const [resourceForm, setResourceForm] = useState({
    title: '',
    provider: '',
    type: 'youtube',
    url: '',
    language: 'English / Hindi',
    description: '',
    is_free: true,
    career_ids: [],
    skill_ids: []
  });
  const [saving, setSaving] = useState(false);

  const loadAllAdminData = useCallback(async () => {
    try {
      setError('');
      const [anData, cData, sData, pData, oData, rData] = await Promise.all([
        apiRequest('/admin/analytics'),
        apiRequest('/careers?sort=title'),
        apiRequest('/skills'),
        apiRequest('/pathways'),
        apiRequest('/opportunities?include_all=1'),
        apiRequest('/resources')
      ]);
      setAnalytics(anData);
      setCareers(cData.careers || []);
      setSkills(sData.skills || []);
      setPathways(pData.pathways || []);
      setOpportunities(oData.opportunities || []);
      setResources(rData.resources || []);
    } catch (err) {
      setError(err.message || 'Failed to load admin data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllAdminData();
  }, [loadAllAdminData]);

  const showToast = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3500);
  };

  // --- Career CRUD ---
  const openCareerModal = (career = null) => {
    setEditingCareer(career);
    if (career) {
      setCareerForm({
        title: career.title || '',
        industry: career.industry || 'Technology & AI',
        description: career.description || '',
        daily_responsibilities_text: (career.daily_responsibilities || []).join('\n'),
        work_environment: career.work_environment || '',
        salary_range: career.salary_range || '',
        growth_outlook: career.growth_outlook || '',
        interest_tags: career.interest_tags || [],
        skills: (career.skills || []).map((s) => s._id || s)
      });
    } else {
      setCareerForm({
        title: '',
        industry: 'Technology & AI',
        description: '',
        daily_responsibilities_text: '',
        work_environment: '',
        salary_range: '',
        growth_outlook: '',
        interest_tags: [],
        skills: []
      });
    }
    setShowCareerForm(true);
  };

  const handleSaveCareer = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        title: careerForm.title.trim(),
        industry: careerForm.industry.trim(),
        description: careerForm.description.trim(),
        daily_responsibilities: careerForm.daily_responsibilities_text
          .split('\n')
          .map((x) => x.trim())
          .filter(Boolean),
        work_environment: careerForm.work_environment.trim(),
        salary_range: careerForm.salary_range.trim(),
        growth_outlook: careerForm.growth_outlook.trim(),
        interest_tags: careerForm.interest_tags,
        skills: careerForm.skills
      };
      if (editingCareer) {
        await apiRequest(`/careers/${editingCareer._id}`, {
          method: 'PUT',
          body: JSON.stringify(payload)
        });
        showToast('Career updated successfully.');
      } else {
        await apiRequest('/careers', {
          method: 'POST',
          body: JSON.stringify(payload)
        });
        showToast('Career created successfully.');
      }
      setShowCareerForm(false);
      await loadAllAdminData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCareer = async (id, title) => {
    if (!window.confirm(`Delete career "${title}" and its linked opportunities?`)) return;
    try {
      await apiRequest(`/careers/${id}`, { method: 'DELETE' });
      showToast(`Deleted "${title}".`);
      await loadAllAdminData();
    } catch (err) {
      setError(err.message);
    }
  };

  // --- Skill CRUD ---
  const openSkillModal = (skill = null) => {
    setEditingSkill(skill);
    if (skill) {
      setSkillForm({
        name: skill.name || '',
        category: skill.category || 'technical',
        level: skill.level || 'foundational',
        description: skill.description || '',
        career_ids: (skill.career_ids || []).map((c) => c._id || c)
      });
    } else {
      setSkillForm({
        name: '',
        category: 'technical',
        level: 'foundational',
        description: '',
        career_ids: []
      });
    }
    setShowSkillForm(true);
  };

  const handleSaveSkill = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingSkill) {
        await apiRequest(`/skills/${editingSkill._id}`, {
          method: 'PUT',
          body: JSON.stringify(skillForm)
        });
        showToast('Skill updated successfully.');
      } else {
        await apiRequest('/skills', {
          method: 'POST',
          body: JSON.stringify(skillForm)
        });
        showToast('Skill created successfully.');
      }
      setShowSkillForm(false);
      await loadAllAdminData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSkill = async (id, name) => {
    if (!window.confirm(`Delete skill "${name}"?`)) return;
    try {
      await apiRequest(`/skills/${id}`, { method: 'DELETE' });
      showToast(`Deleted skill "${name}".`);
      await loadAllAdminData();
    } catch (err) {
      setError(err.message);
    }
  };

  // --- Pathway CRUD ---
  const openPathwayModal = (pw = null) => {
    setEditingPathway(pw);
    if (pw) {
      setPathwayForm({
        name: pw.name || '',
        type: pw.type || 'degree',
        duration: pw.duration || '',
        entrance_requirements: pw.entrance_requirements || '',
        region_availability: pw.region_availability || '',
        education_stage: pw.education_stage || 'Class 12',
        career_ids: (pw.career_ids || []).map((c) => c._id || c)
      });
    } else {
      setPathwayForm({
        name: '',
        type: 'degree',
        duration: '',
        entrance_requirements: '',
        region_availability: '',
        education_stage: 'Class 12',
        career_ids: []
      });
    }
    setShowPathwayForm(true);
  };

  const handleSavePathway = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingPathway) {
        await apiRequest(`/pathways/${editingPathway._id}`, {
          method: 'PUT',
          body: JSON.stringify(pathwayForm)
        });
        showToast('Pathway updated successfully.');
      } else {
        await apiRequest('/pathways', {
          method: 'POST',
          body: JSON.stringify(pathwayForm)
        });
        showToast('Pathway created successfully.');
      }
      setShowPathwayForm(false);
      await loadAllAdminData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePathway = async (id, name) => {
    if (!window.confirm(`Delete pathway "${name}"?`)) return;
    try {
      await apiRequest(`/pathways/${id}`, { method: 'DELETE' });
      showToast(`Deleted pathway "${name}".`);
      await loadAllAdminData();
    } catch (err) {
      setError(err.message);
    }
  };

  // --- Opportunity CRUD & Approval ---
  const openOppModal = (opp = null) => {
    setEditingOpp(opp);
    if (opp) {
      setOppForm({
        title: opp.title || '',
        company: opp.company || '',
        type: opp.type || 'internship',
        location: opp.location || '',
        link: opp.link || '',
        stipend_or_salary: opp.stipend_or_salary || '',
        career_id: opp.career_id?._id || opp.career_id || '',
        status: opp.status || 'pending',
        source: opp.source || 'curated'
      });
    } else {
      setOppForm({
        title: '',
        company: '',
        type: 'internship',
        location: '',
        link: 'https://www.ncs.gov.in/',
        stipend_or_salary: '',
        career_id: careers[0]?._id || '',
        status: 'approved',
        source: 'curated'
      });
    }
    setShowOppForm(true);
  };

  const handleSaveOpp = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingOpp) {
        await apiRequest(`/opportunities/${editingOpp._id}`, {
          method: 'PUT',
          body: JSON.stringify(oppForm)
        });
        showToast('Opportunity updated successfully.');
      } else {
        await apiRequest('/opportunities', {
          method: 'POST',
          body: JSON.stringify(oppForm)
        });
        showToast('Opportunity created successfully.');
      }
      setShowOppForm(false);
      await loadAllAdminData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleOppStatus = async (opp) => {
    const nextStatus = opp.status === 'approved' ? 'pending' : 'approved';
    try {
      await apiRequest(`/opportunities/${opp._id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: nextStatus })
      });
      showToast(`Listing marked as ${nextStatus}.`);
      await loadAllAdminData();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteOpp = async (id, title) => {
    if (!window.confirm(`Delete opportunity "${title}"?`)) return;
    try {
      await apiRequest(`/opportunities/${id}`, { method: 'DELETE' });
      showToast(`Deleted "${title}".`);
      await loadAllAdminData();
    } catch (err) {
      setError(err.message);
    }
  };

  // --- Resource CRUD ---
  const openResourceModal = (res = null) => {
    setEditingResource(res);
    if (res) {
      setResourceForm({
        title: res.title || '',
        provider: res.provider || '',
        type: res.type || 'youtube',
        url: res.url || '',
        language: res.language || 'English / Hindi',
        description: res.description || '',
        is_free: res.is_free !== false,
        career_ids: (res.career_ids || []).map((c) => c._id || c),
        skill_ids: (res.skill_ids || []).map((s) => s._id || s)
      });
    } else {
      setResourceForm({
        title: '',
        provider: 'YouTube — ',
        type: 'youtube',
        url: 'https://www.youtube.com/',
        language: 'English / Hindi',
        description: '',
        is_free: true,
        career_ids: [],
        skill_ids: []
      });
    }
    setShowResourceForm(true);
  };

  const handleSaveResource = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingResource) {
        await apiRequest(`/resources/${editingResource._id}`, {
          method: 'PUT',
          body: JSON.stringify(resourceForm)
        });
        showToast('Learning resource updated successfully.');
      } else {
        await apiRequest('/resources', {
          method: 'POST',
          body: JSON.stringify(resourceForm)
        });
        showToast('Learning resource created successfully.');
      }
      setShowResourceForm(false);
      await loadAllAdminData();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteResource = async (id, title) => {
    if (!window.confirm(`Delete resource "${title}"?`)) return;
    try {
      await apiRequest(`/resources/${id}`, { method: 'DELETE' });
      showToast(`Deleted "${title}".`);
      await loadAllAdminData();
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleIdInList = (list, id) =>
    list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

  if (loading) {
    return <LoadingSpinner label="Loading Admin Analytics and Management Console..." />;
  }

  const maxViews = Math.max(
    1,
    ...((analytics?.most_viewed_careers || []).map((c) => c.views_count || 0))
  );
  const maxBookmarks = Math.max(
    1,
    ...((analytics?.most_bookmarked_careers || []).map((c) => c.bookmark_count || 0))
  );

  const visibleOpportunities =
    oppStatusFilter === 'all'
      ? opportunities
      : opportunities.filter((o) => o.status === oppStatusFilter);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
            <ShieldCheck className="h-3.5 w-3.5" />
            Administrator Console
          </span>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
            Portal Management &amp; Usage Analytics
          </h1>
        </div>
      </div>

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
          {notice}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {ADMIN_TABS.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition ${
                active
                  ? 'bg-blue-700 text-white dark:bg-blue-600'
                  : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
              {t.id === 'opportunities' && analytics?.totals?.pending_opportunities > 0 && (
                <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-extrabold text-slate-950">
                  {analytics.totals.pending_opportunities} pending
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: ANALYTICS */}
      {activeTab === 'analytics' && analytics && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Total Users', value: analytics.totals.users, sub: `${analytics.totals.students} students` },
              { label: 'Careers Published', value: analytics.totals.careers, sub: `${analytics.totals.skills} mapped skills` },
              { label: 'Education Pathways', value: analytics.totals.pathways, sub: `${analytics.totals.resources || 0} learning resources` },
              {
                label: 'Opportunities',
                value: analytics.totals.approved_opportunities,
                sub: `${analytics.totals.pending_opportunities} awaiting approval`
              }
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {kpi.label}
                </div>
                <div className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">
                  {kpi.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                  {kpi.sub}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Most Viewed Careers */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Most Viewed Careers
              </h2>
              <div className="mt-4 space-y-3">
                {(analytics.most_viewed_careers || []).map((c) => (
                  <div key={c._id}>
                    <div className="flex justify-between text-sm font-semibold">
                      <span className="text-slate-800 dark:text-slate-200">{c.title}</span>
                      <span className="text-blue-700 dark:text-blue-400">{c.views_count} views</span>
                    </div>
                    <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-blue-600 dark:bg-blue-500"
                        style={{ width: `${Math.round(((c.views_count || 0) / maxViews) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Most Bookmarked Careers */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Most Bookmarked Careers
              </h2>
              {(!analytics.most_bookmarked_careers ||
                analytics.most_bookmarked_careers.length === 0) ? (
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                  No careers bookmarked yet.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {analytics.most_bookmarked_careers.map((c) => (
                    <div key={c._id}>
                      <div className="flex justify-between text-sm font-semibold">
                        <span className="text-slate-800 dark:text-slate-200">{c.title}</span>
                        <span className="text-amber-700 dark:text-amber-400">
                          {c.bookmark_count} bookmarks
                        </span>
                      </div>
                      <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className="h-full rounded-full bg-amber-500"
                          style={{
                            width: `${Math.round((c.bookmark_count / maxBookmarks) * 100)}%`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Students by Stage */}
              <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
                  <Users className="h-4 w-4 text-blue-600" />
                  Students by Education Stage ({analytics.totals.assessments} assessments completed)
                </div>
                <div className="mt-3 flex flex-wrap gap-3">
                  {(analytics.students_by_stage || []).map((st) => (
                    <div
                      key={st.stage}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                    >
                      <span className="font-bold text-slate-900 dark:text-white">{st.stage}:</span>{' '}
                      <span className="text-slate-600 dark:text-slate-300">{st.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* TAB 2: CAREERS CRUD */}
      {activeTab === 'careers' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Manage Careers ({careers.length})
            </h2>
            <button
              type="button"
              onClick={() => openCareerModal(null)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-sm font-bold text-white hover:bg-blue-800 dark:bg-blue-600"
            >
              <Plus className="h-4 w-4" />
              Add Career
            </button>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <tr>
                  <th className="py-3 pr-4">Title</th>
                  <th className="py-3 pr-4">Industry</th>
                  <th className="py-3 pr-4">Salary Range</th>
                  <th className="py-3 pr-4">Skills</th>
                  <th className="py-3 pr-4">Views</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {careers.map((c) => (
                  <tr key={c._id}>
                    <td className="py-3 pr-4 font-bold text-slate-900 dark:text-white">
                      {c.title}
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{c.industry}</td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                      {c.salary_range}
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                      {(c.skills || []).length}
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                      {c.views_count || 0}
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => openCareerModal(c)}
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCareer(c._id, c.title)}
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-red-200 px-3 text-xs font-bold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/40"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 3: SKILLS CRUD */}
      {activeTab === 'skills' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Manage Skills ({skills.length})
            </h2>
            <button
              type="button"
              onClick={() => openSkillModal(null)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-sm font-bold text-white hover:bg-blue-800 dark:bg-blue-600"
            >
              <Plus className="h-4 w-4" />
              Add Skill
            </button>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <tr>
                  <th className="py-3 pr-4">Name</th>
                  <th className="py-3 pr-4">Category</th>
                  <th className="py-3 pr-4">Level</th>
                  <th className="py-3 pr-4">Careers</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {skills.map((s) => (
                  <tr key={s._id}>
                    <td className="py-3 pr-4 font-bold text-slate-900 dark:text-white">{s.name}</td>
                    <td className="py-3 pr-4 capitalize text-slate-600 dark:text-slate-300">
                      {s.category}
                    </td>
                    <td className="py-3 pr-4 capitalize text-slate-600 dark:text-slate-300">
                      {s.level}
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                      {(s.career_ids || []).length}
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => openSkillModal(s)}
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSkill(s._id, s.name)}
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-red-200 px-3 text-xs font-bold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 4: PATHWAYS CRUD */}
      {activeTab === 'pathways' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Manage Education Pathways ({pathways.length})
            </h2>
            <button
              type="button"
              onClick={() => openPathwayModal(null)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-sm font-bold text-white hover:bg-blue-800 dark:bg-blue-600"
            >
              <Plus className="h-4 w-4" />
              Add Pathway
            </button>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <tr>
                  <th className="py-3 pr-4">Pathway Name</th>
                  <th className="py-3 pr-4">Stage</th>
                  <th className="py-3 pr-4">Type</th>
                  <th className="py-3 pr-4">Duration</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {pathways.map((pw) => (
                  <tr key={pw._id}>
                    <td className="py-3 pr-4 font-bold text-slate-900 dark:text-white">
                      {pw.name}
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                      {pw.education_stage}
                    </td>
                    <td className="py-3 pr-4 capitalize text-slate-600 dark:text-slate-300">
                      {pw.type}
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{pw.duration}</td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => openPathwayModal(pw)}
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePathway(pw._id, pw.name)}
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-red-200 px-3 text-xs font-bold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 5: OPPORTUNITIES CRUD & APPROVAL */}
      {activeTab === 'opportunities' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Manage &amp; Approve Opportunities ({visibleOpportunities.length})
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Only approved listings are visible to students on career pages.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['all', 'pending', 'approved'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setOppStatusFilter(st)}
                  className={`min-h-[38px] rounded-lg px-3 text-xs font-bold capitalize ${
                    oppStatusFilter === st
                      ? 'bg-slate-900 text-white dark:bg-blue-600'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
              <button
                type="button"
                onClick={() => openOppModal(null)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-sm font-bold text-white hover:bg-blue-800 dark:bg-blue-600"
              >
                <Plus className="h-4 w-4" />
                Add Opportunity
              </button>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <tr>
                  <th className="py-3 pr-4">Listing</th>
                  <th className="py-3 pr-4">Career</th>
                  <th className="py-3 pr-4">Type</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {visibleOpportunities.map((opp) => (
                  <tr key={opp._id}>
                    <td className="py-3 pr-4">
                      <div className="font-bold text-slate-900 dark:text-white">{opp.title}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {opp.company} • {opp.location}
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                      {opp.career_id?.title || '—'}
                    </td>
                    <td className="py-3 pr-4 capitalize text-slate-600 dark:text-slate-300">
                      {opp.type}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold capitalize ${
                          opp.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                        }`}
                      >
                        {opp.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex flex-wrap justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleOppStatus(opp)}
                          className={`inline-flex h-9 items-center gap-1 rounded-lg px-3 text-xs font-bold ${
                            opp.status === 'pending'
                              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                              : 'border border-amber-300 text-amber-800 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-300'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                          {opp.status === 'pending' ? 'Approve' : 'Set Pending'}
                        </button>
                        <button
                          type="button"
                          onClick={() => openOppModal(opp)}
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteOpp(opp._id, opp.title)}
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-red-200 px-3 text-xs font-bold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* TAB 6: RESOURCES CRUD */}
      {activeTab === 'resources' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Manage YouTube &amp; Learning Resources ({resources.length})
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Link YouTube channels, SWAYAM/NPTEL courses, and study portals to careers and skills.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openResourceModal(null)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-700 px-4 py-2 text-sm font-bold text-white hover:bg-blue-800 dark:bg-blue-600"
            >
              <Plus className="h-4 w-4" />
              Add Resource
            </button>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <tr>
                  <th className="py-3 pr-4">Title</th>
                  <th className="py-3 pr-4">Provider</th>
                  <th className="py-3 pr-4">Type</th>
                  <th className="py-3 pr-4">Careers / Skills</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {resources.map((res) => (
                  <tr key={res._id}>
                    <td className="py-3 pr-4 font-bold text-slate-900 dark:text-white">
                      {res.title}
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{res.provider}</td>
                    <td className="py-3 pr-4 capitalize text-slate-600 dark:text-slate-300">
                      {res.type.replace('_', ' ')}
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                      {(res.career_ids || []).length} careers • {(res.skill_ids || []).length} skills
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => openResourceModal(res)}
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-300 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteResource(res._id, res.title)}
                          className="inline-flex h-9 items-center gap-1 rounded-lg border border-red-200 px-3 text-xs font-bold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* CAREER FORM MODAL */}
      {showCareerForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {editingCareer ? 'Edit Career' : 'Add New Career'}
              </h3>
              <button
                type="button"
                onClick={() => setShowCareerForm(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCareer} className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Career Title
                  </label>
                  <input
                    required
                    value={careerForm.title}
                    onChange={(e) => setCareerForm({ ...careerForm, title: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Industry
                  </label>
                  <input
                    required
                    value={careerForm.industry}
                    onChange={(e) => setCareerForm({ ...careerForm, industry: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Description
                </label>
                <textarea
                  required
                  rows={3}
                  value={careerForm.description}
                  onChange={(e) => setCareerForm({ ...careerForm, description: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Daily Responsibilities (one per line)
                </label>
                <textarea
                  rows={3}
                  value={careerForm.daily_responsibilities_text}
                  onChange={(e) =>
                    setCareerForm({ ...careerForm, daily_responsibilities_text: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Salary Range (INR)
                  </label>
                  <input
                    required
                    value={careerForm.salary_range}
                    onChange={(e) => setCareerForm({ ...careerForm, salary_range: e.target.value })}
                    placeholder="e.g. ₹5 LPA – ₹20 LPA"
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Growth Outlook
                  </label>
                  <input
                    required
                    value={careerForm.growth_outlook}
                    onChange={(e) =>
                      setCareerForm({ ...careerForm, growth_outlook: e.target.value })
                    }
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Work Environment
                </label>
                <input
                  required
                  value={careerForm.work_environment}
                  onChange={(e) =>
                    setCareerForm({ ...careerForm, work_environment: e.target.value })
                  }
                  className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <span className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Interest Tags (for Quiz matching)
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {INTEREST_TAG_KEYS.map((tag) => {
                    const checked = careerForm.interest_tags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() =>
                          setCareerForm({
                            ...careerForm,
                            interest_tags: toggleIdInList(careerForm.interest_tags, tag)
                          })
                        }
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                          checked
                            ? 'bg-blue-700 text-white'
                            : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {TAG_LABELS[tag]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Required Skills ({careerForm.skills.length} selected)
                </span>
                <div className="mt-2 grid max-h-40 grid-cols-1 gap-1.5 overflow-y-auto rounded-xl border border-slate-200 p-3 sm:grid-cols-2 dark:border-slate-700">
                  {skills.map((s) => (
                    <label key={s._id} className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={careerForm.skills.includes(s._id)}
                        onChange={() =>
                          setCareerForm({
                            ...careerForm,
                            skills: toggleIdInList(careerForm.skills, s._id)
                          })
                        }
                      />
                      <span>
                        {s.name} <span className="opacity-60">({s.level})</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCareerForm(false)}
                  className="min-h-[44px] rounded-xl border border-slate-300 px-4 text-sm font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[44px] rounded-xl bg-blue-700 px-5 text-sm font-bold text-white hover:bg-blue-800"
                >
                  {saving ? 'Saving...' : 'Save Career'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SKILL FORM MODAL */}
      {showSkillForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {editingSkill ? 'Edit Skill' : 'Add Skill'}
              </h3>
              <button type="button" onClick={() => setShowSkillForm(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveSkill} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Skill Name
                </label>
                <input
                  required
                  value={skillForm.name}
                  onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                  className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Category
                  </label>
                  <select
                    value={skillForm.category}
                    onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="technical">Technical</option>
                    <option value="soft">Soft</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Level
                  </label>
                  <select
                    value={skillForm.level}
                    onChange={(e) => setSkillForm({ ...skillForm, level: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="foundational">Foundational</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Short Student-Friendly Description
                </label>
                <textarea
                  rows={2}
                  value={skillForm.description}
                  onChange={(e) => setSkillForm({ ...skillForm, description: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <span className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Link to Careers ({skillForm.career_ids.length} selected)
                </span>
                <div className="mt-2 grid max-h-36 grid-cols-1 gap-1.5 overflow-y-auto rounded-xl border border-slate-200 p-3 sm:grid-cols-2 dark:border-slate-700">
                  {careers.map((c) => (
                    <label key={c._id} className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={skillForm.career_ids.includes(c._id)}
                        onChange={() =>
                          setSkillForm({
                            ...skillForm,
                            career_ids: toggleIdInList(skillForm.career_ids, c._id)
                          })
                        }
                      />
                      <span>{c.title}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSkillForm(false)}
                  className="min-h-[44px] rounded-xl border border-slate-300 px-4 text-sm font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[44px] rounded-xl bg-blue-700 px-5 text-sm font-bold text-white"
                >
                  {saving ? 'Saving...' : 'Save Skill'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PATHWAY FORM MODAL */}
      {showPathwayForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {editingPathway ? 'Edit Pathway' : 'Add Education Pathway'}
              </h3>
              <button type="button" onClick={() => setShowPathwayForm(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSavePathway} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Pathway Name
                </label>
                <input
                  required
                  value={pathwayForm.name}
                  onChange={(e) => setPathwayForm({ ...pathwayForm, name: e.target.value })}
                  className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Stage
                  </label>
                  <select
                    value={pathwayForm.education_stage}
                    onChange={(e) =>
                      setPathwayForm({ ...pathwayForm, education_stage: e.target.value })
                    }
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="Class 10">Class 10</option>
                    <option value="Class 12">Class 12</option>
                    <option value="UG">UG</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Type
                  </label>
                  <select
                    value={pathwayForm.type}
                    onChange={(e) => setPathwayForm({ ...pathwayForm, type: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="degree">Degree</option>
                    <option value="diploma">Diploma</option>
                    <option value="certification">Certification</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Duration
                  </label>
                  <input
                    required
                    value={pathwayForm.duration}
                    onChange={(e) => setPathwayForm({ ...pathwayForm, duration: e.target.value })}
                    placeholder="e.g. 4 Years"
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Entrance Requirements
                </label>
                <input
                  required
                  value={pathwayForm.entrance_requirements}
                  onChange={(e) =>
                    setPathwayForm({ ...pathwayForm, entrance_requirements: e.target.value })
                  }
                  className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Region Availability
                </label>
                <input
                  required
                  value={pathwayForm.region_availability}
                  onChange={(e) =>
                    setPathwayForm({ ...pathwayForm, region_availability: e.target.value })
                  }
                  className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <span className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Link to Careers ({pathwayForm.career_ids.length} selected)
                </span>
                <div className="mt-2 grid max-h-36 grid-cols-1 gap-1.5 overflow-y-auto rounded-xl border border-slate-200 p-3 sm:grid-cols-2 dark:border-slate-700">
                  {careers.map((c) => (
                    <label key={c._id} className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={pathwayForm.career_ids.includes(c._id)}
                        onChange={() =>
                          setPathwayForm({
                            ...pathwayForm,
                            career_ids: toggleIdInList(pathwayForm.career_ids, c._id)
                          })
                        }
                      />
                      <span>{c.title}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPathwayForm(false)}
                  className="min-h-[44px] rounded-xl border border-slate-300 px-4 text-sm font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[44px] rounded-xl bg-blue-700 px-5 text-sm font-bold text-white"
                >
                  {saving ? 'Saving...' : 'Save Pathway'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* OPPORTUNITY FORM MODAL */}
      {showOppForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {editingOpp ? 'Edit Opportunity' : 'Add Job / Internship'}
              </h3>
              <button type="button" onClick={() => setShowOppForm(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveOpp} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Role Title
                </label>
                <input
                  required
                  value={oppForm.title}
                  onChange={(e) => setOppForm({ ...oppForm, title: e.target.value })}
                  className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Company / Organization
                  </label>
                  <input
                    required
                    value={oppForm.company}
                    onChange={(e) => setOppForm({ ...oppForm, company: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Linked Career
                  </label>
                  <select
                    required
                    value={oppForm.career_id}
                    onChange={(e) => setOppForm({ ...oppForm, career_id: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    {careers.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Type
                  </label>
                  <select
                    value={oppForm.type}
                    onChange={(e) => setOppForm({ ...oppForm, type: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="internship">Internship</option>
                    <option value="job">Job</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Status
                  </label>
                  <select
                    value={oppForm.status}
                    onChange={(e) => setOppForm({ ...oppForm, status: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Location
                  </label>
                  <input
                    required
                    value={oppForm.location}
                    onChange={(e) => setOppForm({ ...oppForm, location: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Stipend / Salary
                  </label>
                  <input
                    value={oppForm.stipend_or_salary}
                    onChange={(e) =>
                      setOppForm({ ...oppForm, stipend_or_salary: e.target.value })
                    }
                    placeholder="e.g. ₹20,000 / month"
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    External Apply Link
                  </label>
                  <input
                    required
                    type="url"
                    value={oppForm.link}
                    onChange={(e) => setOppForm({ ...oppForm, link: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowOppForm(false)}
                  className="min-h-[44px] rounded-xl border border-slate-300 px-4 text-sm font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[44px] rounded-xl bg-blue-700 px-5 text-sm font-bold text-white"
                >
                  {saving ? 'Saving...' : 'Save Opportunity'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RESOURCE FORM MODAL */}
      {showResourceForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {editingResource ? 'Edit Learning Resource' : 'Add Learning Resource'}
              </h3>
              <button type="button" onClick={() => setShowResourceForm(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveResource} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Resource Title
                </label>
                <input
                  required
                  value={resourceForm.title}
                  onChange={(e) => setResourceForm({ ...resourceForm, title: e.target.value })}
                  className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Type
                  </label>
                  <select
                    value={resourceForm.type}
                    onChange={(e) => setResourceForm({ ...resourceForm, type: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="youtube">YouTube</option>
                    <option value="course">Free Course</option>
                    <option value="govt_portal">Govt Portal</option>
                    <option value="documentation">Documentation</option>
                    <option value="practice">Practice</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Channel / Provider
                  </label>
                  <input
                    required
                    value={resourceForm.provider}
                    onChange={(e) => setResourceForm({ ...resourceForm, provider: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                    Language
                  </label>
                  <input
                    value={resourceForm.language}
                    onChange={(e) => setResourceForm({ ...resourceForm, language: e.target.value })}
                    className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  URL (YouTube channel, playlist, or course link)
                </label>
                <input
                  required
                  type="url"
                  value={resourceForm.url}
                  onChange={(e) => setResourceForm({ ...resourceForm, url: e.target.value })}
                  className="mt-1 h-11 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={resourceForm.description}
                  onChange={(e) => setResourceForm({ ...resourceForm, description: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
              <div>
                <span className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Link to Careers ({resourceForm.career_ids.length} selected)
                </span>
                <div className="mt-2 grid max-h-32 grid-cols-1 gap-1.5 overflow-y-auto rounded-xl border border-slate-200 p-3 sm:grid-cols-2 dark:border-slate-700">
                  {careers.map((c) => (
                    <label key={c._id} className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={resourceForm.career_ids.includes(c._id)}
                        onChange={() =>
                          setResourceForm({
                            ...resourceForm,
                            career_ids: toggleIdInList(resourceForm.career_ids, c._id)
                          })
                        }
                      />
                      <span>{c.title}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <span className="block text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Link to Skills ({resourceForm.skill_ids.length} selected)
                </span>
                <div className="mt-2 grid max-h-32 grid-cols-1 gap-1.5 overflow-y-auto rounded-xl border border-slate-200 p-3 sm:grid-cols-2 dark:border-slate-700">
                  {skills.map((s) => (
                    <label key={s._id} className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={resourceForm.skill_ids.includes(s._id)}
                        onChange={() =>
                          setResourceForm({
                            ...resourceForm,
                            skill_ids: toggleIdInList(resourceForm.skill_ids, s._id)
                          })
                        }
                      />
                      <span>{s.name}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowResourceForm(false)}
                  className="min-h-[44px] rounded-xl border border-slate-300 px-4 text-sm font-bold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[44px] rounded-xl bg-blue-700 px-5 text-sm font-bold text-white"
                >
                  {saving ? 'Saving...' : 'Save Resource'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
