import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function InputWithButton({ props }) {
  return (
    <div className="flex flex-col w-full max-w-sm sm:max-w-lg gap-2">
      <div className="flex w-full items-center gap-2">
        <Input type="text" placeholder={props.inputLabel} className="rounded-full p-6" />
        <Button type="submit" variant="outline" className="rounded-full p-6">
          {props.buttonLabel}
        </Button>
      </div>
      <span className="text-muted-foreground text-sm p-1">Esse software irá mapear e visualizar as redes de colaboração de pesquisadores de maneira interativa.</span>
    </div>
  )
}
