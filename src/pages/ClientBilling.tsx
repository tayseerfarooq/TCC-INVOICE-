import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, DollarSign, Calendar, FileText } from "lucide-react";
import ClientPortalLayout from "@/components/ClientPortalLayout";

const ClientBilling = () => {
  return (
    <ClientPortalLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-primary">Billing & Invoices</h1>
          <p className="text-muted-foreground mt-2">
            Manage your billing information and view invoices
          </p>
        </div>

        {/* Coming Soon Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="h-5 w-5" />
              <span>Billing Portal</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-6">
                <DollarSign className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">Coming Soon</h3>
              <p className="text-muted-foreground max-w-md mx-auto mb-6">
                We're working on bringing you a comprehensive billing portal where you can view invoices, 
                make payments, and manage your billing preferences.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg">
                  <FileText className="h-5 w-5 text-accent" />
                  <span className="text-sm font-medium">Invoice History</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg">
                  <CreditCard className="h-5 w-5 text-accent" />
                  <span className="text-sm font-medium">Payment Methods</span>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg">
                  <Calendar className="h-5 w-5 text-accent" />
                  <span className="text-sm font-medium">Billing Schedule</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Need Help with Billing?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                For any billing-related questions or concerns, please contact our support team.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold text-primary mb-2">Email Support</h4>
                  <p className="text-sm text-muted-foreground">billing@thechecklistco.in</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold text-primary mb-2">Phone Support</h4>
                  <p className="text-sm text-muted-foreground">+91 70222 80402</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </ClientPortalLayout>
  );
};

export default ClientBilling;
