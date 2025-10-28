import { Link } from 'react-router-dom';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold text-neutral-900">Aurora Commerce</h1>
            <p className="text-sm text-neutral-600">Your modern shopping companion</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link to="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-16">
        <section className="grid gap-6 lg:grid-cols-2">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="text-3xl">Smarter shopping starts here</CardTitle>
              <CardDescription>
                Manage your profile, track orders, and stay up-to-date with shipment progress in a single place.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link to="/register">Create your account</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-brand-50">
            <CardContent className="space-y-4 p-6">
              <div>
                <h2 className="text-2xl font-semibold text-brand-800">New account center</h2>
                <p className="text-brand-700">
                  Personalized dashboard, real-time order tracking, and secure profile management designed for you.
                </p>
              </div>
              <ul className="space-y-2 text-brand-700">
                <li>• Update personal details and shipping addresses</li>
                <li>• Review purchase history with smart filters</li>
                <li>• Access order timelines and download invoices</li>
              </ul>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
