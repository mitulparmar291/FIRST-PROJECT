import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CreditCard, Download, Info } from 'lucide-react';

const primaryFees = [
  { item: 'Tuition Fee (Quarterly)', amount: '₹12,500', frequency: 'Quarterly' },
  { item: 'Registration Fee (One-time)', amount: '₹5,000', frequency: 'One-time' },
  { item: 'Activity Fee', amount: '₹2,000', frequency: 'Annual' },
  { item: 'Library Fee', amount: '₹1,500', frequency: 'Annual' },
  { item: 'Sports & Wellness', amount: '₹2,500', frequency: 'Annual' },
];

const scienceFees = [
  { item: 'Tuition Fee (Quarterly)', amount: '₹20,000', frequency: 'Quarterly' },
  { item: 'Lab & Equipment Fee', amount: '₹7,500', frequency: 'Annual' },
  { item: 'Examination Fee', amount: '₹3,000', frequency: 'Annual' },
  { item: 'Workshop & Seminar Fee', amount: '₹4,000', frequency: 'Annual' },
  { item: 'Library & Digital Resources', amount: '₹2,500', frequency: 'Annual' },
];

export default function FeesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Fee Structure</h1>
        <p className="text-muted-foreground">
          Detailed fee breakdown for Primary and Science departments.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Academic Fees</CardTitle>
              <CardDescription>Select a department to view the fee breakdown.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="primary" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="primary">Primary Section</TabsTrigger>
                  <TabsTrigger value="science">Science Section</TabsTrigger>
                </TabsList>
                
                <TabsContent value="primary">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Fee Description</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Frequency</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {primaryFees.map((fee, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{fee.item}</TableCell>
                          <TableCell>{fee.amount}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{fee.frequency}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow className="bg-muted/50 font-bold">
                        <TableCell>Total (Estimated Annual)</TableCell>
                        <TableCell colSpan={2}>₹61,000</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TabsContent>

                <TabsContent value="science">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Fee Description</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Frequency</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {scienceFees.map((fee, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{fee.item}</TableCell>
                          <TableCell>{fee.amount}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{fee.frequency}</Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                      <TableRow className="bg-muted/50 font-bold">
                        <TableCell>Total (Estimated Annual)</TableCell>
                        <TableCell colSpan={2}>₹97,000</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter className="flex justify-between border-t pt-6">
                <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download Fee Card
                </Button>
                <Button>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Pay Online
                </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Fee Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3 text-sm">
                <Info className="h-5 w-5 text-primary shrink-0" />
                <p>Fees must be paid within the first 10 days of each quarter.</p>
              </div>
              <div className="flex gap-3 text-sm">
                <Info className="h-5 w-5 text-primary shrink-0" />
                <p>A late fine of ₹500 per week will be applicable after the deadline.</p>
              </div>
              <div className="flex gap-3 text-sm">
                <Info className="h-5 w-5 text-primary shrink-0" />
                <p>Transport fees (if applicable) are charged monthly based on distance.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Need Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                If you have questions regarding the fee structure or installment plans, please contact our accounts department.
              </p>
              <Button variant="secondary" className="w-full">Contact Accounts</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
