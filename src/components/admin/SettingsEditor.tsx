"use client";

import type { ReactNode } from "react";
import { Card, ImageField, Notice, PageHeader, SaveBar, Toggle } from "@/components/admin/ui";
import { useSiteDraft } from "@/components/admin/useSiteDraft";
import type { SiteData } from "@content/site";
import type { FeatureFlags, SiteSettings, SocialLinks } from "@content/model";
import { Globe, Mail, Phone, WhatsApp, Sparkle } from "@/components/ui/Icons";

const FLAG_COPY: Record<keyof FeatureFlags, { label: string; description: string }> = {
  work: {
    label: "قسم الأعمال",
    description: "معرض المشاريع وحالات العمل. يظهر في الصفحة بعد إضافة عناصر.",
  },
  clients: {
    label: "قسم العملاء",
    description: "شعارات العملاء والشراكات.",
  },
  team: {
    label: "قسم الهدايا الدعائية",
    description: "باقات الهدايا الدعائية — معروضة بشارة «قريبًا» لحين تفعيل الطلب.",
  },
  journal: {
    label: "قسم المدونة",
    description: "المقالات والرؤى والأخبار.",
  },
  packages: {
    label: "قسم الباقات",
    description:
      "إظهار أو إخفاء قسم الباقات بالكامل، مع أزراره وروابطه في القائمة.",
  },
  packagePrices: {
    label: "أسعار الباقات",
    description:
      "عند الإيقاف تُخفى الأسعار وتظهر «السعر عند الطلب»، وتبقى الباقات وأزرار الطلب.",
  },
};

const SOCIAL_FIELDS: Array<[keyof SocialLinks, string, React.ComponentType<{ size?: number; className?: string }>]> = [
  ["instagram", "Instagram", Globe],
  ["x", "X (Twitter)", Globe],
  ["snapchat", "Snapchat", Globe],
  ["linkedin", "LinkedIn", Globe],
  ["tiktok", "TikTok", Globe],
  ["youtube", "YouTube", Globe],
  ["behance", "Behance", Globe],
  ["facebook", "Facebook", Globe],
];

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="admin-label">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[10px] leading-5 text-[#8A9797]">{hint}</span>}
    </label>
  );
}

export function SettingsEditor({ initialData }: { initialData: SiteData }) {
  const { draft, setDraft, dirty, saving, message, save, discard } =
    useSiteDraft(initialData);

  const setSettings = (patch: Partial<SiteSettings>) => {
    setDraft((current) => ({
      ...current,
      settings: { ...current.settings, ...patch },
    }));
  };

  const setSocial = (key: keyof SocialLinks, value: string) => {
    setDraft((current) => ({
      ...current,
      settings: {
        ...current.settings,
        social: { ...current.settings.social, [key]: value },
      },
    }));
  };

  const setFlag = (key: keyof FeatureFlags, value: boolean) => {
    setDraft((current) => ({
      ...current,
      flags: { ...current.flags, [key]: value },
    }));
  };

  const settings = draft.settings;

  const cardActions = (Icon: React.ComponentType<{ size?: number; className?: string }>, color: string) => (
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white border border-[${color}] shadow-sm">
      <Icon size={16} className={`text-[${color}]`} />
    </div>
  );

  return (
    <div>
      <PageHeader
        eyebrow="SETTINGS / الإعدادات"
        title="الإعدادات والهوية"
        description="بيانات التواصل، الروابط الاجتماعية، الشعار والصور، الكلمات المفتاحية، وتشغيل الأقسام المخفية."
      />

      <div className="space-y-5">
        {/* الهوية */}
        <Card
          title="الهوية"
          description="الأسماء التي تظهر في محركات البحث وبيانات المنظمة."
          actions={cardActions(Sparkle, "#D1A246")}
        >
          <div className="admin-field-row">
            <Field label="الاسم بالعربية">
              <input
                className="admin-input"
                value={settings.nameAr}
                onChange={(event) => setSettings({ nameAr: event.target.value })}
              />
            </Field>
            <Field label="الاسم بالإنجليزية">
              <input
                className="admin-input"
                dir="ltr"
                value={settings.nameEn}
                onChange={(event) => setSettings({ nameEn: event.target.value })}
              />
            </Field>
            <Field label="الاسم القانوني / الكامل">
              <input
                className="admin-input"
                dir="ltr"
                value={settings.legalName}
                onChange={(event) => setSettings({ legalName: event.target.value })}
              />
            </Field>
            <Field
              label="رابط الموقع"
              hint="مثال: https://artenergy.sa — يُستخدم في محركات البحث وخرائط الموقع."
            >
              <input
                className="admin-input"
                dir="ltr"
                type="url"
                value={settings.url}
                onChange={(event) => setSettings({ url: event.target.value })}
              />
            </Field>
            <Field label="العنوان (عربي)">
              <input
                className="admin-input"
                value={settings.addressAr}
                onChange={(event) => setSettings({ addressAr: event.target.value })}
                placeholder="اختياري"
              />
            </Field>
            <Field label="العنوان (إنجليزي)">
              <input
                className="admin-input"
                dir="ltr"
                value={settings.addressEn}
                onChange={(event) => setSettings({ addressEn: event.target.value })}
                placeholder="Optional"
              />
            </Field>
          </div>
        </Card>

        {/* صورة واجهة الموقع */}
        <Card
          title="صورة واجهة الموقع"
          description="الصورة التي تملأ واجهة الموقع بالكامل، ويظهر فوقها اسم الموقع والعنوان."
          actions={cardActions(Sparkle, "#139CAA")}
        >
          <div className="max-w-xl">
            <ImageField
              label="صورة الهيرو"
              value={settings.heroImage}
              onChange={(value) => setSettings({ heroImage: value })}
              hint="يُفضّل صورة أفقية عريضة بجودة عالية (مثل 1920×1080) لأنها تملأ الشاشة كخلفية."
            />
          </div>
          <div className="mt-4">
            <Notice tone="info">
              اختر صورة واضحة وغير مزدحمة في الجهة المقابلة للنص، وستظهر مباشرة بعد الحفظ.
            </Notice>
          </div>
        </Card>

        {/* بيانات التواصل */}
        <Card
          title="بيانات التواصل"
          description="تظهر في الهيدر، الفوتر، صفحة التواصل، وأزرار واتساب."
          actions={cardActions(Mail, "#3DC1C5")}
        >
          <div className="admin-field-row">
            <Field label="البريد الإلكتروني">
              <input
                className="admin-input"
                dir="ltr"
                type="email"
                value={settings.email}
                onChange={(event) => setSettings({ email: event.target.value })}
              />
            </Field>
            <Field label="رقم الهاتف (كما يظهر)">
              <input
                className="admin-input"
                dir="ltr"
                value={settings.phoneDisplay}
                onChange={(event) => setSettings({ phoneDisplay: event.target.value })}
              />
            </Field>
            <Field label="رابط الهاتف" hint="مثال: tel:+966550561844">
              <input
                className="admin-input"
                dir="ltr"
                value={settings.phoneHref}
                onChange={(event) => setSettings({ phoneHref: event.target.value })}
              />
            </Field>
            <Field
              label="رقم واتساب"
              hint="أرقام فقط مع رمز الدولة، بدون + أو مسافات. مثال: 966550561844"
            >
              <input
                className="admin-input"
                dir="ltr"
                value={settings.whatsapp}
                onChange={(event) => setSettings({ whatsapp: event.target.value })}
              />
            </Field>
            <Field label="رمز الدولة">
              <input
                className="admin-input max-w-[120px]"
                dir="ltr"
                value={settings.country}
                onChange={(event) => setSettings({ country: event.target.value })}
              />
            </Field>
          </div>
        </Card>

        {/* نطاق الحملة */}
        <Card
          title="نطاق الحملة"
          description="السعران المستخدمان في قسم الحملات ومنشئ الباقات."
          actions={cardActions(WhatsApp, "#F28C28")}
        >
          <div className="admin-field-row max-w-xl">
            <Field label="الحد الأدنى (ريال)">
              <input
                className="admin-input"
                dir="ltr"
                type="number"
                min={0}
                value={settings.campaignMin}
                onChange={(event) =>
                  setSettings({ campaignMin: Number(event.target.value) })
                }
              />
            </Field>
            <Field label="الحد الأعلى (ريال)">
              <input
                className="admin-input"
                dir="ltr"
                type="number"
                min={0}
                value={settings.campaignMax}
                onChange={(event) =>
                  setSettings({ campaignMax: Number(event.target.value) })
                }
              />
            </Field>
          </div>
        </Card>

        {/* الشعار والصور */}
        <Card
          title="الشعار والصور"
          actions={cardActions(Phone, "#D1A246")}
        >
          <div className="grid gap-4 md:grid-cols-3">
            <ImageField
              label="الشعار"
              value={settings.logoUrl}
              onChange={(value) => setSettings({ logoUrl: value })}
              hint="اتركه فارغًا لاستخدام شعار ART ENERGY المرسوم. يُفضّل PNG بخلفية شفافة."
            />
            <ImageField
              label="صورة المشاركة (OG)"
              value={settings.ogImage}
              onChange={(value) => setSettings({ ogImage: value })}
              hint="تظهر عند مشاركة الموقع. المقاس المثالي 1200×630."
            />
            <ImageField
              label="الأيقونة (Favicon)"
              value={settings.favicon}
              onChange={(value) => setSettings({ favicon: value })}
              hint="يمكن استخدام SVG أو PNG. الافتراضي: /icon.svg"
            />
          </div>
        </Card>

        {/* الروابط الاجتماعية */}
        <Card
          title="روابط التواصل الاجتماعي"
          description="اترك الحقل فارغًا لإخفاء المنصة. لا تظهر أي روابط غير مضافة."
          actions={cardActions(Globe, "#139CAA")}
        >
          <div className="admin-field-row">
            {SOCIAL_FIELDS.map(([key, label]) => (
              <Field key={key} label={label}>
                <input
                  className="admin-input"
                  dir="ltr"
                  type="url"
                  value={settings.social[key]}
                  onChange={(event) => setSocial(key, event.target.value)}
                  placeholder="https://…"
                />
              </Field>
            ))}
          </div>
        </Card>

        {/* الكلمات المفتاحية */}
        <Card
          title="الكلمات المفتاحية (SEO)"
          description="كلمة أو عبارة في كل سطر."
          actions={cardActions(Sparkle, "#D1A246")}
        >
          <div className="admin-field-row">
            <Field label="عربي">
              <textarea
                className="admin-textarea"
                value={settings.keywordsAr.join("\n")}
                onChange={(event) =>
                  setSettings({
                    keywordsAr: event.target.value
                      .split("\n")
                      .map((item) => item.trim())
                      .filter(Boolean),
                  })
                }
              />
            </Field>
            <Field label="إنجليزي">
              <textarea
                className="admin-textarea"
                dir="ltr"
                value={settings.keywordsEn.join("\n")}
                onChange={(event) =>
                  setSettings({
                    keywordsEn: event.target.value
                      .split("\n")
                      .map((item) => item.trim())
                      .filter(Boolean),
                  })
                }
              />
            </Field>
          </div>
        </Card>

        {/* الأقسام المخفية */}
        <Card
          title="الأقسام المخفية"
          description="شغّل القسم بعد إضافة عناصره من صفحة «الأقسام المخفية»."
          actions={cardActions(Sparkle, "#0B2730")}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {(Object.keys(FLAG_COPY) as Array<keyof FeatureFlags>).map((key) => (
              <Toggle
                key={key}
                label={FLAG_COPY[key].label}
                description={FLAG_COPY[key].description}
                checked={draft.flags[key]}
                onChange={(value) => setFlag(key, value)}
              />
            ))}
          </div>
          <div className="mt-4">
            <Notice tone="info">
              الأقسام تظهر بين «لماذا نحن» و«تواصل معنا». إذا كان القسم مفعّلًا
              وبدون عناصر، يظهر مكان بديل أنيق بدلًا من مساحة فارغة.
            </Notice>
          </div>
        </Card>

        <SaveBar
          dirty={dirty}
          saving={saving}
          message={message}
          onSave={save}
          onDiscard={discard}
        />
      </div>
    </div>
  );
}
