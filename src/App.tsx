import { useState } from 'react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
  Modal,
  ModalBody,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  Pagination,
  RadioGroup,
  Select,
  Skeleton,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from './components/ui';

const breadcrumbItems = [
  { label: 'Dashboard', href: '#' },
  { label: 'Projects', href: '#' },
  { label: 'Design System', current: true },
];

const radioOptions = [
  { value: 'standard', label: 'Standard', description: 'Basic plan with essential features.' },
  { value: 'pro', label: 'Pro', description: 'Advanced plan for growing teams.' },
  { value: 'enterprise', label: 'Enterprise', description: 'Custom plan for large organizations.' },
];

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [switchOn, setSwitchOn] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [page, setPage] = useState(2);

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-semibold text-neutral-900">UI Design System</h1>
            <p className="text-sm text-neutral-600">Reusable, accessible components powered by Tailwind.</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-10">
        <section className="space-y-4">
          <Breadcrumb items={breadcrumbItems} />
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary Button</Button>
            <Button variant="subtle">Subtle Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="destructive">Danger Button</Button>
            <Button variant="link">Link Button</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Default</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="neutral">Neutral</Badge>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Form Controls</CardTitle>
              <CardDescription>Accessible inputs with validation messaging and helper text.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input label="Email" type="email" placeholder="you@example.com" helperText="We will never share your email." />
              <Input label="Password" type="password" placeholder="••••••" error="Password must be at least 8 characters." />
              <Select label="Role" defaultValue="" helperText="Choose the best match.">
                <option disabled value="">
                  Select role
                </option>
                <option value="designer">Designer</option>
                <option value="developer">Developer</option>
                <option value="manager">Manager</option>
              </Select>
              <Textarea label="Bio" placeholder="Tell us something about yourself" helperText="Max 280 characters" />
              <Checkbox label="Subscribe to newsletter" helperText="Receive updates once a month" />
              <Switch
                label="Enable notifications"
                description="Stay up to date with product news"
                checked={switchOn}
                onChange={setSwitchOn}
              />
              <RadioGroup
                label="Choose plan"
                options={radioOptions}
                value={selectedPlan}
                onChange={setSelectedPlan}
              />
            </CardContent>
            <CardFooter className="justify-end">
              <Button variant="outline">Cancel</Button>
              <Button>Save changes</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Feedback & States</CardTitle>
              <CardDescription>Alerts, skeletons, and loading indicators communicate status.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <AlertTitle>Heads up!</AlertTitle>
                <AlertDescription>You can customize any component to match your brand voice.</AlertDescription>
              </Alert>
              <Alert variant="success">
                <AlertTitle>Success</AlertTitle>
                <AlertDescription>Your changes have been saved successfully.</AlertDescription>
              </Alert>
              <Alert variant="danger" dismissible onDismiss={() => window.alert('Dismissed error alert')}>
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>Something went wrong. Try again later.</AlertDescription>
              </Alert>
              <div className="grid grid-cols-3 gap-3">
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
              </div>
              <div className="grid gap-2">
                <div className="h-3 w-1/3">
                  <Skeleton variant="text" />
                </div>
                <div className="h-3 w-1/2">
                  <Skeleton variant="text" />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Data Display</CardTitle>
              <CardDescription>Responsive table with pagination and emphasis on readability.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Email</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Jane Cooper</TableCell>
                    <TableCell>Product Manager</TableCell>
                    <TableCell>
                      <Badge variant="success">Active</Badge>
                    </TableCell>
                    <TableCell>jane.cooper@example.com</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Floyd Miles</TableCell>
                    <TableCell>Software Engineer</TableCell>
                    <TableCell>
                      <Badge variant="warning">Pending</Badge>
                    </TableCell>
                    <TableCell>floyd.miles@example.com</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Emma Stone</TableCell>
                    <TableCell>UX Designer</TableCell>
                    <TableCell>
                      <Badge variant="neutral">Offline</Badge>
                    </TableCell>
                    <TableCell>emma.stone@example.com</TableCell>
                  </TableRow>
                </TableBody>
                <TableCaption>A list of your team members.</TableCaption>
              </Table>
              <Pagination
                page={page}
                total={42}
                pageSize={10}
                onPageChange={setPage}
              />
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Overview</h3>
                <p className="text-sm text-neutral-600">
                  High-level summary of key metrics for your product or service.
                </p>
              </div>
            </TabsContent>
            <TabsContent value="analytics">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Analytics</h3>
                <p className="text-sm text-neutral-600">
                  Detailed breakdowns with actionable insights and visualizations.
                </p>
              </div>
            </TabsContent>
            <TabsContent value="reports">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">Reports</h3>
                <p className="text-sm text-neutral-600">
                  Exportable reports to share with stakeholders and teammates.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </main>

      <Modal open={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <ModalHeader onClose={() => setIsModalOpen(false)}>
          <div>
            <ModalTitle>Invite team member</ModalTitle>
            <ModalDescription>Send an invite email to add a new collaborator to your workspace.</ModalDescription>
          </div>
        </ModalHeader>
        <ModalBody className="space-y-4">
          <Input label="Email address" placeholder="alex@makes.design" />
          <Select label="Role" defaultValue="editor">
            <option value="viewer">Viewer</option>
            <option value="editor">Editor</option>
            <option value="admin">Administrator</option>
          </Select>
          <Checkbox label="Send a welcome email" defaultChecked />
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setIsModalOpen(false)}>Send invite</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

export default App;
