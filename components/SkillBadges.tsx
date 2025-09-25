import { AlertCircleIcon, BadgeCheckIcon, CheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export function SkillBadges() {
  return (
    <div className="flex flex-col my-5 items-center gap-2">
      <div className="flex w-full justify-center flex-wrap mx-4 gap-4">
        <Badge>Typescript</Badge>
        <Badge variant="secondary">JavaScript</Badge>
        <Badge variant="destructive">Python</Badge>
        <Badge variant="outline">Postgres</Badge>
        <Badge variant="secondary">CLoudflare</Badge>
        <Badge variant="destructive">Express</Badge>
        <Badge variant="outline">React.js</Badge>
        <Badge variant="secondary">Nextjs</Badge>
        <Badge variant="destructive" 
          className="bg-blue-500 text-white dark:bg-blue-600">Hono</Badge>
        <Badge variant="outline">Prisma</Badge>
      </div>
      <div className="flex w-full justify-center flex-wrap mx-4 gap-4">
        <Badge
          variant="secondary"
          className="bg-blue-500 text-white dark:bg-blue-600"
        >
          <BadgeCheckIcon />
          n8n
        </Badge>
        <Badge className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">
          AI & ML
        </Badge>
        <Badge
          className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
          variant="destructive"
        >
          VSCODE
        </Badge>
        <Badge
          className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
          variant="outline"
        >
          ...
        </Badge>
      </div>
    </div>
  )
}
