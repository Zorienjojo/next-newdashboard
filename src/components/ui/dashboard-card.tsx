import * as React from "react" 
import { cn } from "@/lib/utils" 
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./card"

interface DashboardCardProps extends React.ComponentProps<typeof Card> {
  title?: string
  description?: string
  value?: number | string
  icon?: React.ReactNode
}

export function DashboardCard({
  title,
  description,
  value,
  icon,
  className,
  children,
  ...props
}: DashboardCardProps) {
  return (
    <Card className={cn("", className)} {...props}>

      {/* 卡片icon,標題,描述 */}
      <CardHeader>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {icon && (
              <div className="text-muted-foreground">
                {icon}
              </div>
            )}
            {title && (
              <CardTitle className="text-sm font-medium">
                {title}
              </CardTitle>
            )}
          </div>
          {description && (
            <CardDescription className="text-xs">
              {description}
            </CardDescription>
          )}
        </div>
      </CardHeader>
      
      {/* 數值 */}
      {value && (
        <CardContent>
          <div className="space-y-2">
            <div className="text-3xl font-bold">
              {value}
            </div>
          </div>
        </CardContent>
      )}
      
      {children && (
        <CardContent>
          {children}
        </CardContent>
      )}
    </Card>
  )
}
