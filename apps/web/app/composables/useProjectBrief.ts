import { services } from '~/data/services'
import { briefCopy } from '~/data/brief'
import { contactCopy } from '~/data/contact'

export function useProjectBrief() {
  const { locale } = useI18n()
  const t = computed(() => briefCopy[locale.value])
  const step = ref(1)
  const selected = ref<string[]>([])
  const unsure = ref(false)
  const answers = reactive<Record<string, string>>({})
  const plan = reactive({ budget: '', later: false, time: -1 })
  const profile = reactive({
    name: '',
    company: '',
    email: '',
    phone: '',
    callSlot: 'anytime' as keyof typeof briefCopy.tr.callSlots,
    channel: 'call' as 'call' | 'whatsapp' | 'email',
  })
  const questions = computed(() =>
    unsure.value
      ? [{ id: 'unsure', label: contactCopy[locale.value].unsure, prompt: t.value.questions.unsure }]
      : services
          .filter((s) => selected.value.includes(s.en.slug))
          .map((s) => ({ id: s.en.slug, label: s[locale.value].name, prompt: t.value.questions[s.en.slug] })),
  )
  const groups = computed(() => {
    const l = t.value
    const lines = [
      questions.value.map((q) => q.label).join(', '),
      questions.value.map((q) => q.label + ' — ' + (answers[q.id]?.trim() || l.empty)).join('\n'),
      [l.budget + ': ' + (plan.later ? l.later : plan.budget.trim()), l.time + ' ' + l.times[plan.time]].join(
        '\n',
      ),
      [
        profile.name.trim(),
        profile.company.trim(),
        l.channel + ': ' + l[profile.channel],
        profile.channel !== 'email' ? profile.phone.trim() : profile.email.trim(),
        profile.channel === 'call' ? l.callTime + ' ' + l.callSlots[profile.callSlot] : '',
      ]
        .filter(Boolean)
        .join('\n'),
    ]
    return lines.map((body, i) => ({ title: l.steps[i] ?? '', body, step: i + 1 }))
  })
  const summary = computed(() => groups.value.map((g) => g.title + '\n' + g.body).join('\n\n'))
  return { step, t, selected, unsure, answers, plan, profile, questions, groups, summary }
}
