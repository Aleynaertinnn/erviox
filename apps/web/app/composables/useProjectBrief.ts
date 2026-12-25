import { strategyNote } from '~/data/marketing'
import { softwareModules, softwareCopy } from '~/data/software'
import { packageNames, packageCopy } from '~/data/webPackages'
import { commerceNames, commerceCopy, platforms, platformLabels } from '~/data/commerce'
import { services } from '~/data/services'
import { briefCopy } from '~/data/brief'
import { contactCopy } from '~/data/contact'

export function useProjectBrief() {
  const { locale } = useI18n()
  const t = computed(() => briefCopy[locale.value])
  const step = ref(1)
  const query = useRoute().query
  const requested = query.service
  const requestedModules =
    requested === 'custom-software' && typeof query.modules === 'string' ? query.modules.split(',') : []
  const modules = ref(softwareModules.filter((m) => requestedModules.includes(m.id)).map((m) => m.id))
  const packages = reactive(
    [
      { id: 'web-design', names: packageNames, choice: computed(() => packageCopy[locale.value].choice) },
      { id: 'e-commerce', names: commerceNames, choice: computed(() => commerceCopy[locale.value].choice) },
    ].map((item) => ({
      ...item,
      value:
        requested === item.id
          ? (item.names.find((name) => name.toLowerCase().replaceAll(' ', '-') === query.package) ?? '')
          : '',
    })),
  )
  const initial = services.find((item) => item.en.slug === requested)
  const selected = ref<string[]>(initial ? [initial.en.slug] : [])
  const unsure = ref(false)
  const answers = reactive<Record<string, string>>({})
  if (requested === 'digital-marketing')
    answers['digital-marketing'] = strategyNote(query.strategy, locale.value)
  const platform = platforms.find((item) => item.id === query.platform)
  if (requested === 'e-commerce' && platform) {
    answers['e-commerce'] =
      platform.need[locale.value] + '. ' + platformLabels[locale.value].note + ' — ' + platform.name + '.'
  }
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
      questions.value
        .map((q) => {
          const pkg = packages.find((item) => item.id === q.id)
          return pkg?.value ? q.label + ' · ' + pkg.choice + ' — ' + pkg.value : q.label
        })
        .join(', '),
      questions.value
        .map((q) => {
          const names =
            q.id === 'custom-software'
              ? softwareModules.filter((m) => modules.value.includes(m.id)).map((m) => m[locale.value])
              : []
          const text = [
            names.length ? softwareCopy[locale.value].modules + ' — ' + names.join(', ') : '',
            answers[q.id]?.trim(),
          ]
            .filter(Boolean)
            .join('\n')
          return q.label + ' — ' + (text || l.empty)
        })
        .join('\n'),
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
  return { modules, packages, step, t, selected, unsure, answers, plan, profile, questions, groups, summary }
}
