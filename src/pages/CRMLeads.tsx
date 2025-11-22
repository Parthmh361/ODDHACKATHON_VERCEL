import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import NavbarLayout from "@/components/NavbarLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface Lead {
  id: string;
  name: string;
  contact_name: string | null;
  email: string | null;
  phone: string | null;
  stage: string;
  expected_revenue: number | null;
  priority: string;
  assigned_to: string | null;
}

const CRMLeads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStage, setSelectedStage] = useState<string>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    contact_name: "",
    email: "",
    phone: "",
    stage: "new",
    expected_revenue: "",
    priority: "medium",
    notes: "",
  });

  const stages = [
    { value: "new", label: "New", color: "bg-gray-500" },
    { value: "contacted", label: "Contacted", color: "bg-blue-500" },
    { value: "qualified", label: "Qualified", color: "bg-yellow-500" },
    { value: "proposal", label: "Proposal", color: "bg-purple-500" },
    { value: "negotiation", label: "Negotiation", color: "bg-orange-500" },
    { value: "won", label: "Won", color: "bg-green-500" },
    { value: "lost", label: "Lost", color: "bg-red-500" },
  ];

  const priorities = [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
    { value: "urgent", label: "Urgent" },
  ];

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const { data, error } = await (supabase as any)
        .from('crm_leads')
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setLeads((data as unknown as Lead[]) || []);
    } catch (error) {
      console.error("Error fetching leads:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (lead?: Lead) => {
    if (lead) {
      setEditingLead(lead);
      setFormData({
        name: lead.name,
        contact_name: lead.contact_name || "",
        email: lead.email || "",
        phone: lead.phone || "",
        stage: lead.stage,
        expected_revenue: lead.expected_revenue?.toString() || "",
        priority: lead.priority,
        notes: "",
      });
    } else {
      setEditingLead(null);
      setFormData({
        name: "",
        contact_name: "",
        email: "",
        phone: "",
        stage: "new",
        expected_revenue: "",
        priority: "medium",
        notes: "",
      });
    }
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      toast.error("Lead name is required");
      return;
    }

    setSaving(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const leadData = {
        name: formData.name,
        contact_name: formData.contact_name || null,
        email: formData.email || null,
        phone: formData.phone || null,
        stage: formData.stage,
        expected_revenue: formData.expected_revenue ? parseFloat(formData.expected_revenue) : null,
        priority: formData.priority,
        notes: formData.notes || null,
        created_by: user.id,
      };

      if (editingLead) {
        const { error } = await (supabase as any)
          .from('crm_leads')
          .update(leadData)
          .eq("id", editingLead.id);

        if (error) throw error;
        toast.success("Lead updated successfully");
      } else {
        const { error } = await (supabase as any)
          .from('crm_leads')
          .insert(leadData);

        if (error) throw error;
        toast.success("Lead created successfully");
      }

      setDialogOpen(false);
      fetchLeads();
    } catch (error: any) {
      console.error("Error saving lead:", error);
      toast.error(error.message || "Failed to save lead");
    } finally {
      setSaving(false);
    }
  };

  const getStageBadge = (stage: string) => {
    const stageInfo = stages.find((s) => s.value === stage);
    return (
      <Badge variant="secondary" className="capitalize">
        {stageInfo?.label || stage}
      </Badge>
    );
  };

  const getPriorityBadge = (priority: string) => {
    const variants: Record<string, any> = {
      low: "secondary",
      medium: "default",
      high: "default",
      urgent: "destructive",
    };

    return (
      <Badge variant={variants[priority] || "secondary"} className="capitalize">
        {priority}
      </Badge>
    );
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.contact_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = selectedStage === "all" || lead.stage === selectedStage;
    return matchesSearch && matchesStage;
  });

  const groupedLeads = stages.reduce((acc, stage) => {
    acc[stage.value] = filteredLeads.filter((lead) => lead.stage === stage.value);
    return acc;
  }, {} as Record<string, Lead[]>);

  return (
    <NavbarLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">CRM Pipeline</h1>
            <p className="text-muted-foreground mt-2">
              Manage leads and sales opportunities
            </p>
          </div>
          <Button onClick={() => handleOpenDialog()}>
            <Plus className="h-4 w-4 mr-2" />
            New Lead
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedStage} onValueChange={setSelectedStage}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="All Stages" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Stages</SelectItem>
              {stages.map((stage) => (
                <SelectItem key={stage.value} value={stage.value}>
                  {stage.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-64 w-full" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {stages.map((stage) => (
              <Card key={stage.value} className="flex flex-col">
                <CardHeader className={`${stage.color} text-white rounded-t-lg`}>
                  <CardTitle className="text-lg flex justify-between items-center">
                    {stage.label}
                    <Badge variant="secondary" className="ml-2">
                      {groupedLeads[stage.value]?.length || 0}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 pt-4 space-y-3 max-h-[500px] overflow-y-auto">
                  {groupedLeads[stage.value]?.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No leads
                    </p>
                  ) : (
                    groupedLeads[stage.value]?.map((lead) => (
                      <Card
                        key={lead.id}
                        className="p-3 cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => handleOpenDialog(lead)}
                      >
                        <div className="space-y-2">
                          <h4 className="font-semibold text-sm">{lead.name}</h4>
                          {lead.contact_name && (
                            <p className="text-xs text-muted-foreground">{lead.contact_name}</p>
                          )}
                          {lead.expected_revenue && (
                            <p className="text-sm font-medium text-green-600">
                              ${lead.expected_revenue.toLocaleString()}
                            </p>
                          )}
                          <div className="flex justify-between items-center">
                            {getPriorityBadge(lead.priority)}
                          </div>
                        </div>
                      </Card>
                    ))
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingLead ? "Edit Lead" : "New Lead"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Lead Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter lead name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact_name">Contact Person</Label>
              <Input
                id="contact_name"
                value={formData.contact_name}
                onChange={(e) => setFormData({ ...formData, contact_name: e.target.value })}
                placeholder="Enter contact person"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="contact@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Enter phone number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stage">Stage</Label>
              <Select
                value={formData.stage}
                onValueChange={(value) => setFormData({ ...formData, stage: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {stages.map((stage) => (
                    <SelectItem key={stage.value} value={stage.value}>
                      {stage.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="expected_revenue">Expected Revenue</Label>
              <Input
                id="expected_revenue"
                type="number"
                value={formData.expected_revenue}
                onChange={(e) => setFormData({ ...formData, expected_revenue: e.target.value })}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {priorities.map((priority) => (
                    <SelectItem key={priority.value} value={priority.value}>
                      {priority.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Enter notes"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </NavbarLayout>
  );
};

export default CRMLeads;
