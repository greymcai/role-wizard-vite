import React, { useState, useMemo } from 'react';

const THEME_CATALOG = [
  { id: 'marketing', label: 'Marketing', description: 'Brand growth, campaigns, audience acquisition, analytics.' },
  { id: 'development', label: 'Development', description: 'Software architecture, coding, testing, DevOps.' },
  { id: 'writing', label: 'Writing', description: 'Storytelling, technical writing, copywriting, editing.' },
  { id: 'business', label: 'Business Strategy', description: 'Strategic planning, operations, go-to-market.' },
  { id: 'creative', label: 'Creative', description: 'Design, multimedia, ideation, visual systems.' },
  { id: 'research', label: 'Research', description: 'Investigation, data analysis, academic rigor.' },
  { id: 'personal', label: 'Personal Development', description: 'Coaching, skill building, habit design.' },
];

function classNames(...xs) {
  return xs.filter(Boolean).join(' ');
}

function ThemeSelectionModule({ value, onChange, onNext }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Choose a Theme</h2>
          <p className="text-sm text-gray-500 mt-1">
            Pick the domain that best matches the role you want to create. This tunes terminology, assumed knowledge, and the style of responses.
          </p>
        </div>
        <div className="text-sm text-gray-400">Step 1 of 5</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {THEME_CATALOG.map((t) => (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={classNames(
              'text-left p-4 rounded-2xl shadow-sm border transition-all transform hover:-translate-y-1',
              value === t.id
                ? 'ring-2 ring-offset-2 ring-blue-300 border-blue-500 bg-gradient-to-tr from-white to-blue-50'
                : 'border-gray-200 bg-white'
            )}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-lg">{t.label}</div>
                <div className="text-sm text-gray-500 mt-1">{t.description}</div>
              </div>
              <div className="ml-4 text-xs text-gray-400">Select</div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Why this matters: Themes focus the role's vocabulary, tools, and methodologies to produce more targeted outputs.
        </div>
        <div>
          <button
            onClick={onNext}
            disabled={!value}
            className={classNames(
              'px-5 py-2 rounded-xl font-medium transition-all',
              value ? 'bg-blue-600 text-white shadow hover:bg-blue-700' : 'bg-gray-300 text-gray-600 cursor-not-allowed'
            )}
          >
            Continue
          </button>
        </div>
      </div>

      <div className="mt-3 text-sm text-gray-400">Test this module: choose a theme and click Continue to progress.</div>
    </div>
  );
}

function RoleSpecificationModule({ spec, onChange, onBack, onNext }) {
  const errors = {};
  if (!spec.title || spec.title.trim().length < 3) errors.title = 'Give your role a concise title (3+ chars).';
  if (!spec.expertise || spec.expertise < 1) errors.expertise = 'Specify an expertise level (1-10).';
  if (!spec.years && spec.years !== 0) errors.years = 'Add years of relevant experience.';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Role Specification</h2>
          <p className="text-sm text-gray-500 mt-1">Define the core attributes that shape the role's voice and capability.</p>
        </div>
        <div className="text-sm text-gray-400">Step 2 of 5</div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <label className="block">
          <div className="text-sm font-medium text-gray-700">Role Title</div>
          <input
            value={spec.title}
            onChange={(e) => onChange({ ...spec, title: e.target.value })}
            className="mt-1 block w-full rounded-xl border-gray-200 shadow-sm p-3"
            placeholder="e.g. Senior Growth Engineer"
          />
          {errors.title && <div className="text-xs text-red-500 mt-1">{errors.title}</div>}
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block">
            <div className="text-sm font-medium text-gray-700">Expertise (1-10)</div>
            <input
              type="number"
              min={1}
              max={10}
              value={spec.expertise}
              onChange={(e) => onChange({ ...spec, expertise: Number(e.target.value) })}
              className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
            />
            {errors.expertise && <div className="text-xs text-red-500 mt-1">{errors.expertise}</div>}
          </label>

          <label className="block">
            <div className="text-sm font-medium text-gray-700">Years of Experience</div>
            <input
              type="number"
              min={0}
              value={spec.years}
              onChange={(e) => onChange({ ...spec, years: Number(e.target.value) })}
              className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
            />
            {errors.years && <div className="text-xs text-red-500 mt-1">{errors.years}</div>}
          </label>

          <label className="block">
            <div className="text-sm font-medium text-gray-700">Communication Style</div>
            <select
              value={spec.style}
              onChange={(e) => onChange({ ...spec, style: e.target.value })}
              className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
            >
              <option value="concise">Concise & direct</option>
              <option value="narrative">Narrative & friendly</option>
              <option value="technical">Technical & formal</option>
              <option value="coaching">Coaching & supportive</option>
            </select>
          </label>
        </div>

        <label>
          <div className="text-sm font-medium text-gray-700">Key Responsibilities / Focus</div>
          <textarea
            value={spec.focus}
            onChange={(e) => onChange({ ...spec, focus: e.target.value })}
            rows={4}
            className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
            placeholder="Describe what this role will be asked to do (3–6 bullet-like phrases)."
          />
        </label>

        <label>
          <div className="text-sm font-medium text-gray-700">Domain Tools / Frameworks (comma-separated)</div>
          <input
            value={spec.tools}
            onChange={(e) => onChange({ ...spec, tools: e.target.value })}
            className="mt-1 block w-full rounded-xl border-gray-200 shadow-sm p-3"
            placeholder="e.g. React, Next.js, Google Analytics, HubSpot"
          />
        </label>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={onBack} className="px-4 py-2 rounded-xl border border-gray-200">Back</button>
        <div>
          <button
            onClick={onNext}
            className={classNames(
              'px-5 py-2 rounded-xl font-medium transition-all',
              Object.keys(errors).length ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-blue-600 text-white shadow hover:bg-blue-700'
            )}
            disabled={Object.keys(errors).length > 0}
          >
            Continue
          </button>
        </div>
      </div>

      <div className="text-sm text-gray-400">Test this module: fill the fields (title, expertise, years) to enable Continue.</div>
    </div>
  );
}

function generateRoleDefinition(themeLabel, spec, uniquenessHints = {}) {
  const tools = spec.tools ? spec.tools.split(',').map((s) => s.trim()).filter(Boolean) : [];

  const base = [];
  base.push(`Role: ${spec.title || `${themeLabel} Specialist`}`);
  base.push(`Domain: ${themeLabel}`);
  base.push(`Expertise Level: ${spec.expertise}/10 — ${spec.years} years experience`);
  base.push(`Communication Style: ${spec.style}`);

  if (spec.focus) base.push(`Primary Focus: ${spec.focus}`);
  if (tools.length) base.push(`Tools & Frameworks: ${tools.join(', ')}`);

  const behavior = uniquenessHints.behavior || 'meticulous, evidence-driven, and pragmatic';
  const personality = uniquenessHints.personality || 'calmly confident with friendly wit';
  const methodologies = uniquenessHints.methodologies || 'lean experimentation, A/B testing, and reproducible research practices';

  base.push(`Behavioral characteristics: ${behavior}.`);
  base.push(`Personality: ${personality}.`);
  base.push(`Methodologies: ${methodologies}.`);

  base.push(`Instructional constraints: Prefer concise, actionable outputs. When asked to produce multi-step plans, include rationale, risks, and a short checklist.`);

  return base.join('\n');
}

function RoleGenerationEngine({ theme, spec, onBack, onNext, onGenerated }) {
  const themeLabel = useMemo(() => THEME_CATALOG.find((t) => t.id === theme)?.label || 'General', [theme]);
  const [hints, setHints] = useState({ behavior: '', personality: '', methodologies: '' });
  const [generated, setGenerated] = useState('');

  function handleGenerate() {
    const out = generateRoleDefinition(themeLabel, spec, {
      behavior: hints.behavior || undefined,
      personality: hints.personality || undefined,
      methodologies: hints.methodologies || undefined,
    });
    setGenerated(out);
    onGenerated && onGenerated(out);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Role Generation</h2>
          <p className="text-sm text-gray-500 mt-1">Add uniqueness hints to make the generated role feel like a real expert.</p>
        </div>
        <div className="text-sm text-gray-400">Step 3 of 5</div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <label>
          <div className="text-sm font-medium text-gray-700">Behavioral characteristics (optional)</div>
          <input
            value={hints.behavior}
            onChange={(e) => setHints({ ...hints, behavior: e.target.value })}
            className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
            placeholder="e.g. prioritizes evidence, asks clarifying questions, avoids jargon"
          />
        </label>

        <label>
          <div className="text-sm font-medium text-gray-700">Personality traits (optional)</div>
          <input
            value={hints.personality}
            onChange={(e) => setHints({ ...hints, personality: e.target.value })}
            className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
            placeholder="e.g. warm, wry, detail-oriented"
          />
        </label>

        <label>
          <div className="text-sm font-medium text-gray-700">Preferred methodologies (optional)</div>
          <input
            value={hints.methodologies}
            onChange={(e) => setHints({ ...hints, methodologies: e.target.value })}
            className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
            placeholder="e.g. agile, design thinking, statistical hypothesis testing"
          />
        </label>

        <div className="flex gap-2">
          <button onClick={handleGenerate} className="px-4 py-2 rounded-xl bg-green-600 text-white">Generate Role</button>
          <button onClick={() => {
            setHints({ behavior: '', personality: '', methodologies: '' });
            setGenerated('');
          }} className="px-4 py-2 rounded-xl border">Reset</button>
        </div>

        <div>
          <div className="text-sm font-medium text-gray-700">Generated Role Definition</div>
          <pre className="mt-2 p-4 rounded-xl bg-gray-50 border overflow-auto text-sm" style={{ whiteSpace: 'pre-wrap' }}>{generated}</pre>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={onBack} className="px-4 py-2 rounded-xl border border-gray-200">Back</button>
        <div>
          <button
            onClick={() => onNext(generated)}
            disabled={!generated}
            className={classNames('px-5 py-2 rounded-xl font-medium transition-all', generated ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600 cursor-not-allowed')}
          >
            Continue
          </button>
        </div>
      </div>

      <div className="text-sm text-gray-400">Test this module: add one or more hints and press Generate. Continue is enabled after generation.</div>
    </div>
  );
}

function PreviewRefinementModule({ rawRole, onBack, onNext, onUpdate }) {
  const [draft, setDraft] = useState(rawRole || '');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Preview & Refinement</h2>
          <p className="text-sm text-gray-500 mt-1">Edit the role definition. Make it crisp, add examples, or constrain responses.</p>
        </div>
        <div className="text-sm text-gray-400">Step 4 of 5</div>
      </div>

      <div>
        <div className="text-sm font-medium text-gray-700">Editable Role Definition</div>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={12}
          className="mt-2 w-full rounded-xl border-gray-200 shadow-sm p-4 font-mono text-sm"
        />
      </div>

      <div className="flex items-center justify-between">
        <button onClick={onBack} className="px-4 py-2 rounded-xl border border-gray-200">Back</button>
        <div className="flex gap-2">
          <button onClick={() => { setDraft(rawRole); }} className="px-4 py-2 rounded-xl border">Revert</button>
          <button
            onClick={() => { onUpdate(draft); onNext(); }}
            className="px-5 py-2 rounded-xl bg-blue-600 text-white"
          >
            Accept & Continue
          </button>
        </div>
      </div>

      <div className="text-sm text-gray-400">Test this module: edit the generated role and click Accept & Continue to proceed.</div>
    </div>
  );
}

function ExportModule({ finalRole, onBack }) {
  const json = useMemo(() => ({ role: finalRole, createdAt: new Date().toISOString() }), [finalRole]);

  function copyToClipboard() {
    navigator.clipboard && navigator.clipboard.writeText(finalRole);
    alert('Role copied to clipboard');
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Export</h2>
          <p className="text-sm text-gray-500 mt-1">Your final role definition is ready. Export as plain text or JSON for integration into prompts.</p>
        </div>
        <div className="text-sm text-gray-400">Step 5 of 5</div>
      </div>

      <div>
        <div className="text-sm font-medium text-gray-700">Final Role (Plain Text)</div>
        <pre className="mt-2 p-4 rounded-xl bg-white border overflow-auto text-sm" style={{ whiteSpace: 'pre-wrap' }}>{finalRole}</pre>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button onClick={copyToClipboard} className="px-4 py-2 rounded-xl border">Copy Text</button>
          <button onClick={() => { navigator.clipboard && navigator.clipboard.writeText(JSON.stringify(json, null, 2)); alert('Copied JSON'); }} className="px-4 py-2 rounded-xl border">Copy JSON</button>
          <a
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(finalRole)}`}
            download={`role_definition_${(new Date()).toISOString()}.txt`}
            className="px-4 py-2 rounded-xl border text-center"
          >
            Download .txt
          </a>
        </div>
      </div>

      <div className="text-sm text-gray-400">Test this module: use Copy or Download to get the definition into your clipboard or device.</div>

      <div className="mt-6 text-xs text-gray-500">Hint: Paste the plain text directly into your LLM prompt as a system instruction for consistent results.</div>
    </div>
  );
}

export default function RoleDefinitionWizard() {
  const [step, setStep] = useState(1);
  const [theme, setTheme] = useState(null);
  const [spec, setSpec] = useState({ title: '', expertise: 5, years: 3, style: 'concise', focus: '', tools: '' });
  const [generatedRole, setGeneratedRole] = useState('');
  const [finalRole, setFinalRole] = useState('');

  function resetToStart() {
    setStep(1); setTheme(null); setSpec({ title: '', expertise: 5, years: 3, style: 'concise', focus: '', tools: '' }); setGeneratedRole(''); setFinalRole('');
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">RD</div>
          <div>
            <div className="text-lg font-semibold">Role Definition Wizard</div>
            <div className="text-sm text-gray-500">Create deep, unique role definitions for AI prompts</div>
          </div>
          <div className="ml-auto text-sm text-gray-500">Progress: {step}/5</div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="mb-6">
            <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
              <div className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all" style={{ width: `${(step/5)*100}%` }} />
            </div>
          </div>

          <div className="min-h-[320px]">
            {step === 1 && (
              <ThemeSelectionModule
                value={theme}
                onChange={(val) => setTheme(val)}
                onNext={() => setStep(2)}
              />
            )}

            {step === 2 && (
              <RoleSpecificationModule
                spec={spec}
                onChange={setSpec}
                onBack={() => setStep(1)}
                onNext={() => setStep(3)}
              />
            )}

            {step === 3 && (
              <RoleGenerationEngine
                theme={theme}
                spec={spec}
                onBack={() => setStep(2)}
                onNext={(gen) => { setGeneratedRole(gen); setStep(4); }}
                onGenerated={(g) => setGeneratedRole(g)}
              />
            )}

            {step === 4 && (
              <PreviewRefinementModule
                rawRole={generatedRole}
                onBack={() => setStep(3)}
                onNext={() => { setFinalRole(generatedRole); setStep(5); }}
                onUpdate={(d) => setGeneratedRole(d)}
              />
            )}

            {step === 5 && (
              <ExportModule finalRole={generatedRole || finalRole} onBack={() => setStep(4)} />
            )}
          </div>

          <div className="mt-6 border-t pt-4 text-sm text-gray-500 flex items-center justify-between">
            <div>
              <button onClick={resetToStart} className="px-3 py-2 rounded-md border">Reset Wizard</button>
            </div>
            <div>
              <span className="font-medium">Tip:</span> Work module-by-module — each module has a short testing note to validate behavior.
            </div>
          </div>
        </div>

        <div className="mt-6 text-xs text-gray-400">Crafted with progressive disclosure, subtle animations, and a focus on producing precise, expert-level role definitions.</div>
      </div>
    </div>
  );
}
