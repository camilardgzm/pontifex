import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";

export default function LoginPage() {
  return (
    <div className="min-h-dvh bg-background">
      <div className="mx-auto flex min-h-dvh max-w-7xl items-center justify-center px-4">
        <Card className="w-full max-w-md rounded-2xl">
          <CardHeader>
            <CardTitle>Iniciar sesión</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label>Email</Label>
              <Input placeholder="camila@pontifex.com" />
            </div>
            <div className="grid gap-2">
              <Label>Contraseña</Label>
              <Input type="password" />
            </div>
            <Button className="w-full rounded-2xl">Entrar (mock)</Button>
            <div className="text-xs text-muted-foreground">
              UI-only: después conectamos /auth/login del backend.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}