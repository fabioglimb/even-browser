import { Card, useDrawerHeader } from "even-toolkit/web"

// Privacy policy shown inside the app. Keep in sync with PRIVACY.md.
const SECTIONS: { title: string; body: string[] }[] = [
  {
    "title": "Who is responsible",
    "body": [
      "ER Browser is an independent app made by F3TCH (Fabio Galimberti). It is not made by Even Realities. For any privacy question or request, write to f3tch.glimb@gmail.com."
    ]
  },
  {
    "title": "The short version",
    "body": [
      "ER Browser has no account, no ads, no analytics and no tracking. We do not sell your data or share it with anyone for marketing."
    ]
  },
  {
    "title": "Stored on your phone",
    "body": [
      "Your favorites and settings are stored only on your phone, in the Even Realities app storage."
    ]
  },
  {
    "title": "Pages you open",
    "body": [
      "The pages you open are loaded through our server, which receives the page address, fetches the page and returns a text version to your phone. Pages are not stored. The websites you visit see a request from our server, not from your phone, and their own policies apply to their content."
    ]
  },
  {
    "title": "Our server",
    "body": [
      "Some features go through our server, g2hub.f3tch.net, which runs on Cloudflare. Cloudflare processes the technical data of each request, such as your IP address, to deliver it and protect it from abuse. Cloudflare is certified under the EU-US Data Privacy Framework. We do not keep request logs."
    ]
  },
  {
    "title": "Even Realities",
    "body": [
      "The Even Realities app, Even Hub and the glasses are run by Even Realities, and their own privacy policy applies to them."
    ]
  },
  {
    "title": "Legal basis",
    "body": [
      "We process data only to provide the features you choose to use (Art. 6(1)(b) GDPR) and to keep the service secure (Art. 6(1)(f) GDPR)."
    ]
  },
  {
    "title": "Your rights",
    "body": [
      "You can ask to access, correct or delete your data, or object to its processing, by writing to f3tch.glimb@gmail.com. You can delete everything stored on your phone by uninstalling the app. You can also complain to your data protection authority; in Italy this is the Garante per la protezione dei dati personali."
    ]
  },
  {
    "title": "Changes",
    "body": [
      "If this policy changes, the new version will be shown here. Last updated: 18 December 2026."
    ]
  }
]

export function Privacy() {
  useDrawerHeader({ title: "Privacy", backTo: "/settings" })
  return (
    <div className="px-3 pt-4 pb-8 space-y-3">
      {SECTIONS.map((section) => (
        <Card key={section.title}>
          <h2 className="text-[15px] tracking-[-0.15px] text-text font-normal mb-1">{section.title}</h2>
          {section.body.map((p) => (
            <p key={p} className="text-[13px] tracking-[-0.13px] text-text-dim font-normal">{p}</p>
          ))}
        </Card>
      ))}
    </div>
  )
}
