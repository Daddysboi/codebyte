'use client'

import { useEffect, useState } from 'react'
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  GripVertical,
  Pencil,
  Plus,
  Power,
  Trash2,
  X,
} from 'lucide-react'
import { prod } from '@/components/demo/ui'
import { cn } from '@/lib/utils'
import {
  APPROVAL_HELD,
  approvalDepartments,
  approvalEntityTypes,
  approvalRoles,
  approvalStaff,
  approvalWorkflows,
  entityLabel,
  type ApprovalEntityType,
  type ApprovalWorkflow,
  type ApprovalWorkflowLevel,
} from '@/lib/data/demo-approvals'

type WorkflowDraft = Omit<ApprovalWorkflow, 'ref'> & { ref: string }

const fieldLabel = cn('mb-1 block text-[10px] font-bold tracking-wider uppercase', prod.faint)
const fieldClass =
  'h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-blue-500'

function blankDraft(entityType: ApprovalEntityType): WorkflowDraft {
  return {
    id: '',
    ref: '',
    entityType,
    name: '',
    description: '',
    active: true,
    levels: [],
  }
}

function copyWorkflow(workflow: ApprovalWorkflow): WorkflowDraft {
  return {
    ...workflow,
    levels: workflow.levels.map((level) => ({ ...level })),
  }
}

function newLevel(index: number): ApprovalWorkflowLevel {
  return {
    id: `draft-level-${Date.now()}-${index}`,
    levelLabel: '',
    approverType: 'ROLE',
    approverName: '',
    role: '',
    department: '',
  }
}

export function WorkflowDrawer({
  open,
  onClose,
  onNotice,
}: {
  open: boolean
  onClose: () => void
  onNotice: (text: string) => void
}) {
  const [workflows, setWorkflows] = useState<ApprovalWorkflow[]>(() =>
    approvalWorkflows.map((workflow) => copyWorkflow(workflow)),
  )
  const [entity, setEntity] = useState<ApprovalEntityType>('REQUISITION')
  const [draft, setDraft] = useState<WorkflowDraft>(() => blankDraft('REQUISITION'))
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const held = (text: string) => onNotice(`${text} ${APPROVAL_HELD}`)
  const visible = workflows.filter((workflow) => workflow.entityType === entity)
  const patchDraft = (patch: Partial<WorkflowDraft>) => setDraft((current) => ({ ...current, ...patch }))
  const patchLevel = (id: string, patch: Partial<ApprovalWorkflowLevel>) =>
    setDraft((current) => ({
      ...current,
      levels: current.levels.map((level) => (level.id === id ? { ...level, ...patch } : level)),
    }))

  const startNew = () => {
    setDraft(blankDraft(entity))
    setEditing(true)
  }

  const startEdit = (workflow: ApprovalWorkflow) => {
    setDraft(copyWorkflow(workflow))
    setEditing(true)
  }

  const cancelEdit = () => {
    setEditing(false)
    setDraft(blankDraft(entity))
  }

  const addLevel = () =>
    setDraft((current) => ({
      ...current,
      levels: [...current.levels, newLevel(current.levels.length)],
    }))

  const moveLevel = (index: number, delta: number) =>
    setDraft((current) => {
      const target = index + delta
      if (target < 0 || target >= current.levels.length) return current
      const levels = [...current.levels]
      const [moved] = levels.splice(index, 1)
      if (!moved) return current
      levels.splice(target, 0, moved)
      return { ...current, levels }
    })

  const removeLevel = (id: string) =>
    setDraft((current) => ({
      ...current,
      levels: current.levels.filter((level) => level.id !== id),
    }))

  const save = () => {
    const name = draft.name.trim()
    if (!name) {
      held('Workflow name is required.')
      return
    }
    if (!draft.levels.length) {
      held('Add at least one approval level.')
      return
    }
    for (const [index, level] of draft.levels.entries()) {
      const label = level.levelLabel?.trim() || `Level ${index + 1}`
      if (level.approverType === 'USER' && !level.approverName.trim()) {
        held(`Level "${label}" needs an approver selected.`)
        return
      }
      if (level.approverType === 'ROLE' && !level.role.trim()) {
        held(`Level "${label}" needs a role selected.`)
        return
      }
    }
    const record: ApprovalWorkflow = {
      ...draft,
      id: draft.id || `wf-${Date.now()}`,
      ref: draft.ref || `WF-${String(100 + workflows.length).padStart(4, '0')}`,
      name,
      description: draft.description.trim(),
      levels: draft.levels.map((level) => ({ ...level })),
    }
    const isNew = !draft.id
    setWorkflows((current) =>
      isNew ? [...current, record] : current.map((entry) => (entry.id === record.id ? record : entry)),
    )
    setEditing(false)
    setDraft(blankDraft(entity))
    held(isNew ? 'Workflow created.' : 'Workflow updated.')
  }

  const toggleActive = (workflow: ApprovalWorkflow) => {
    const active = !workflow.active
    setWorkflows((current) =>
      current.map((entry) => (entry.id === workflow.id ? { ...entry, active } : entry)),
    )
    held(active ? 'Workflow activated.' : 'Workflow deactivated.')
  }

  const remove = (workflow: ApprovalWorkflow) => {
    setWorkflows((current) => current.filter((entry) => entry.id !== workflow.id))
    if (draft.id === workflow.id) cancelEdit()
    held('Workflow deleted.')
  }

  return (
    <div className="fixed inset-0 z-[90]">
      <button type="button" aria-label="Close drawer" onClick={onClose} className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Approval Workflows"
        className={cn('absolute inset-y-0 right-0 z-[100] flex w-full flex-col bg-white shadow-2xl sm:max-w-[620px]', prod.font)}
      >
        <div className={cn('flex shrink-0 items-start justify-between gap-3 border-b px-5 py-4 sm:px-6', prod.line)}>
          <div className="min-w-0">
            <h2 className={cn('text-lg leading-tight font-bold', prod.ink)}>Approval Workflows</h2>
            <p className={cn('mt-1 text-[11px] leading-relaxed', prod.body)}>
              Chain-of-approval per entity type. Requests follow the active workflow&apos;s levels in order; the entity side-effects run only after the final step.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className={cn('min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6', prod.panel)}>
          <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-2">
            {approvalEntityTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => { setEntity(type); setEditing(false); setDraft(blankDraft(type)) }}
                className={cn(
                  'inline-flex min-h-[44px] shrink-0 items-center rounded-full border px-3 text-[10px] font-bold whitespace-nowrap',
                  entity === type
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : cn('bg-white', prod.line, prod.body),
                )}
              >
                {entityLabel(type)}
              </button>
            ))}
          </div>

          {editing ? (
            <div className={cn('mt-4 rounded-2xl border p-4', prod.line, prod.surface)}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className={cn('text-sm font-bold', prod.ink)}>
                  {draft.id ? `Edit: ${draft.name}` : `New Workflow — ${entityLabel(draft.entityType)}`}
                </h3>
                <button type="button" onClick={cancelEdit} className="min-h-[44px] text-[10px] font-bold text-[#243062]">
                  Cancel edit
                </button>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className={fieldLabel}>Name</span>
                  <input
                    value={draft.name}
                    onChange={(event) => patchDraft({ name: event.target.value })}
                    placeholder="e.g. Requisition Approval — HOD + Admin"
                    aria-label="Workflow name"
                    className={fieldClass}
                  />
                </label>
                <label className="block">
                  <span className={fieldLabel}>Description</span>
                  <input
                    value={draft.description}
                    onChange={(event) => patchDraft({ description: event.target.value })}
                    placeholder="What does this chain govern?"
                    aria-label="Workflow description"
                    className={fieldClass}
                  />
                </label>
              </div>

              <div className={cn('mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2', prod.line)}>
                <div className="min-w-0">
                  <p className={cn('text-[11px] font-bold', prod.ink)}>Active</p>
                  <p className={cn('mt-0.5 text-[10px] leading-relaxed', prod.faint)}>
                    {draft.active
                      ? 'Active — new requests follow this chain.'
                      : 'Inactive — requests use the single-step approval path.'}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={draft.active}
                  aria-label="Active"
                  onClick={() => patchDraft({ active: !draft.active })}
                  className={cn(
                    'relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg',
                    draft.active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400',
                  )}
                >
                  <span className={cn('relative h-4 w-7 rounded-full', draft.active ? 'bg-emerald-500' : 'bg-slate-300')}>
                    <span
                      className={cn(
                        'absolute top-0.5 h-3 w-3 rounded-full bg-white shadow-sm transition-transform',
                        draft.active ? 'translate-x-3.5' : 'translate-x-0.5',
                      )}
                    />
                  </span>
                </button>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2">
                <h4 className={cn('text-[12px] font-bold', prod.ink)}>Approval Levels</h4>
                <button
                  type="button"
                  onClick={addLevel}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 text-[10px] font-bold text-blue-700"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> Add Level
                </button>
              </div>

              {draft.levels.length ? (
                <div className="mt-2 space-y-3">
                  {draft.levels.map((level, index) => (
                    <div key={level.id} className={cn('rounded-xl border p-3', prod.line, prod.surface)}>
                      <div className="flex items-center gap-2">
                        <GripVertical className={cn('h-4 w-4 shrink-0', prod.faint)} strokeWidth={2} aria-hidden="true" />
                        <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold', prod.pill.slate)}>
                          {index + 1}
                        </span>
                        <input
                          value={level.levelLabel ?? ''}
                          onChange={(event) => patchLevel(level.id, { levelLabel: event.target.value })}
                          placeholder={`Level ${index + 1} label`}
                          aria-label={`Level ${index + 1} label`}
                          className={cn(fieldClass, 'h-10 flex-1')}
                        />
                        <button
                          type="button"
                          onClick={() => moveLevel(index, -1)}
                          disabled={index === 0}
                          title="Move level up"
                          aria-label="Move level up"
                          className="inline-flex min-h-[44px] min-w-[32px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveLevel(index, 1)}
                          disabled={index === draft.levels.length - 1}
                          title="Move level down"
                          aria-label="Move level down"
                          className="inline-flex min-h-[44px] min-w-[32px] items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                        >
                          <ArrowDown className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeLevel(level.id)}
                          title="Remove level"
                          aria-label="Remove level"
                          className="inline-flex min-h-[44px] min-w-[32px] items-center justify-center rounded-lg text-rose-500 hover:bg-rose-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        </button>
                      </div>

                      <div className={cn('mt-3 border-t pt-3', prod.line)}>
                        <p className={fieldLabel}>Approver Type</p>
                        <div className={cn('inline-flex items-center gap-0.5 rounded-full border p-0.5', prod.line, prod.chip)}>
                          {(['USER', 'ROLE'] as const).map((kind) => (
                            <button
                              key={kind}
                              type="button"
                              onClick={() => patchLevel(level.id, { approverType: kind })}
                              className={cn(
                                'min-h-[44px] rounded-full px-3 text-[10px] font-bold capitalize',
                                level.approverType === kind ? 'bg-slate-900 text-white' : 'text-slate-500',
                              )}
                            >
                              {kind.toLowerCase()}
                            </button>
                          ))}
                        </div>
                      </div>

                      {level.approverType === 'USER' ? (
                        <label className="mt-3 block">
                          <span className={fieldLabel}>Approver</span>
                          <select
                            value={level.approverName}
                            onChange={(event) => patchLevel(level.id, { approverName: event.target.value })}
                            aria-label={`Level ${index + 1} approver`}
                            className={fieldClass}
                          >
                            <option value="">Select a staff member…</option>
                            {approvalStaff.map((name) => <option key={name} value={name}>{name}</option>)}
                          </select>
                        </label>
                      ) : (
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          <label className="block">
                            <span className={fieldLabel}>Role</span>
                            <select
                              value={level.role}
                              onChange={(event) => patchLevel(level.id, { role: event.target.value })}
                              aria-label={`Level ${index + 1} role`}
                              className={fieldClass}
                            >
                              <option value="">Any role…</option>
                              {approvalRoles.map((role) => <option key={role} value={role}>{entityLabel(role)}</option>)}
                            </select>
                          </label>
                          <label className="block">
                            <span className={fieldLabel}>Department</span>
                            <select
                              value={level.department}
                              onChange={(event) => patchLevel(level.id, { department: event.target.value })}
                              aria-label={`Level ${index + 1} department`}
                              className={fieldClass}
                            >
                              <option value="">Any department</option>
                              {approvalDepartments.map((department) => <option key={department} value={department}>{department}</option>)}
                            </select>
                          </label>
                          <p className={cn('text-[10px] leading-relaxed sm:col-span-2', prod.faint)}>
                            Any {level.role ? entityLabel(level.role) : 'role'} member in {level.department || 'any department'} may action this step.
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className={cn('mt-2 rounded-xl border border-dashed px-3 py-6 text-center text-[11px]', prod.line, prod.faint)}>
                  No levels yet — click &quot;Add Level&quot;.
                </p>
              )}

              <div className={cn('mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-4', prod.line)}>
                <p className={cn('text-[10px] leading-relaxed', prod.faint)}>Steps run in order; rejections stop the chain.</p>
                <button
                  type="button"
                  onClick={save}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#243062] px-4 text-[11px] font-bold text-white"
                >
                  {draft.id ? 'Save Changes' : 'Create Workflow'}
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className={cn('text-[12px] font-bold', prod.ink)}>Workflows</h3>
                <button
                  type="button"
                  onClick={startNew}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-lg px-2 text-[10px] font-bold text-[#243062]"
                >
                  <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> + New Workflow
                </button>
              </div>

              {visible.length ? (
                <div className="mt-2 space-y-3">
                  {visible.map((workflow) => (
                    <div key={workflow.id} className={cn('rounded-2xl border p-4', prod.line, prod.surface)}>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h4 className={cn('text-[12px] font-bold', prod.ink)}>{workflow.name}</h4>
                            <span className={cn('rounded-full px-2 py-0.5 text-[9px] font-bold', workflow.active ? prod.pill.green : prod.pill.slate)}>
                              {workflow.active ? 'Active' : 'Inactive'}
                            </span>
                          </div>
                          <p className={cn('mt-1 text-[10px] leading-relaxed', prod.body)}>{workflow.description || 'No description provided.'}</p>
                          <p className={cn('mt-1 font-mono text-[9px]', prod.faint)}>
                            {workflow.ref} · {workflow.levels.length} level(s)
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-0.5">
                          <button
                            type="button"
                            onClick={() => startEdit(workflow)}
                            title="Edit workflow"
                            aria-label="Edit workflow"
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-indigo-600 hover:bg-indigo-50"
                          >
                            <Pencil className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleActive(workflow)}
                            title={workflow.active ? 'Deactivate' : 'Activate'}
                            aria-label={workflow.active ? 'Deactivate' : 'Activate'}
                            className={cn(
                              'inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg hover:bg-slate-100',
                              workflow.active ? 'text-slate-500' : 'text-emerald-600',
                            )}
                          >
                            <Power className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => remove(workflow)}
                            title="Delete workflow"
                            aria-label="Delete workflow"
                            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-rose-500 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={cn('mt-2 rounded-2xl border border-dashed px-4 py-8 text-center', prod.line)}>
                  <AlertCircle className={cn('mx-auto h-6 w-6', prod.faint)} strokeWidth={2} aria-hidden="true" />
                  <p className={cn('mt-2 text-xs font-bold', prod.ink)}>No workflow configured</p>
                  <p className={cn('mx-auto mt-1 max-w-sm text-[10px] leading-relaxed', prod.body)}>
                    {entityLabel(entity)} requests currently use the single-step approval path. Create a workflow to enforce a chain.
                  </p>
                  <button
                    type="button"
                    onClick={startNew}
                    className="mt-3 inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-3 text-[10px] font-bold text-blue-700"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" /> + New Workflow
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className={cn('flex shrink-0 items-center justify-between gap-3 border-t px-5 py-3 sm:px-6', prod.line)}>
          <span className={cn('text-[10px]', prod.faint)}>{workflows.length} workflow(s) configured</span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#243062] px-4 text-[11px] font-bold text-white"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  )
}
