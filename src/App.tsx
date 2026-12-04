import React, { useState } from 'react';
import { 
  FileCode, 
  Play, 
  Database, 
  Layers, 
  CheckCircle2, 
  Copy, 
  Download, 
  Check, 
  RefreshCw, 
  LayoutDashboard, 
  ShoppingCart, 
  Monitor, 
  Wallet, 
  Boxes, 
  BookOpen, 
  BarChart3, 
  Settings, 
  ShieldAlert, 
  ShieldCheck, 
  Server,
  Cpu,
  ArrowRight
} from 'lucide-react';

// --- FrmMain C# Code Constants ---

const FRM_MAIN_DESIGNER_CODE = `/**
 * ----------------------------------------------------------------------------
 * ERP SYSTEM - C# .NET 8 WinForms (Strict Designer Rule)
 * Form Name: FrmMain.Designer.cs & FrmMain.cs
 * Description: Parent MDI Container / Main Navigation Menu connecting all modules.
 * ----------------------------------------------------------------------------
 */
namespace ERP.Forms
{
    partial class FrmMain
    {
        private System.ComponentModel.IContainer components = null;

        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null)) components.Dispose();
            base.Dispose(disposing);
        }

        private void InitializeComponent()
        {
            this.menuStripMain = new System.Windows.Forms.MenuStrip();
            this.menuFile = new System.Windows.Forms.ToolStripMenuItem();
            this.menuFileSettings = new System.Windows.Forms.ToolStripMenuItem();
            this.menuFileBackup = new System.Windows.Forms.ToolStripMenuItem();
            this.menuFileExit = new System.Windows.Forms.ToolStripMenuItem();

            this.menuAccounts = new System.Windows.Forms.ToolStripMenuItem();
            this.menuAccountsTree = new System.Windows.Forms.ToolStripMenuItem();
            this.menuAccountsJournal = new System.Windows.Forms.ToolStripMenuItem();

            this.menuInventory = new System.Windows.Forms.ToolStripMenuItem();
            this.menuInventoryItems = new System.Windows.Forms.ToolStripMenuItem();
            this.menuInventoryTransfer = new System.Windows.Forms.ToolStripMenuItem();
            this.menuInventoryAdjustment = new System.Windows.Forms.ToolStripMenuItem();

            this.menuPurchases = new System.Windows.Forms.ToolStripMenuItem();
            this.menuPurchasesInvoice = new System.Windows.Forms.ToolStripMenuItem();
            this.menuPurchasesReturn = new System.Windows.Forms.ToolStripMenuItem();

            this.menuSales = new System.Windows.Forms.ToolStripMenuItem();
            this.menuSalesPos = new System.Windows.Forms.ToolStripMenuItem();
            this.menuSalesInvoice = new System.Windows.Forms.ToolStripMenuItem();
            this.menuSalesShift = new System.Windows.Forms.ToolStripMenuItem();

            this.menuTreasury = new System.Windows.Forms.ToolStripMenuItem();
            this.menuTreasuryVoucher = new System.Windows.Forms.ToolStripMenuItem();
            this.menuTreasuryCheques = new System.Windows.Forms.ToolStripMenuItem();

            this.menuReports = new System.Windows.Forms.ToolStripMenuItem();
            this.menuReportsStatements = new System.Windows.Forms.ToolStripMenuItem();
            this.menuReportsFinancial = new System.Windows.Forms.ToolStripMenuItem();
            this.menuReportsClosing = new System.Windows.Forms.ToolStripMenuItem();

            this.statusStripMain = new System.Windows.Forms.StatusStrip();
            this.statusUser = new System.Windows.Forms.ToolStripStatusLabel();
            this.statusBranch = new System.Windows.Forms.ToolStripStatusLabel();
            this.statusTime = new System.Windows.Forms.ToolStripStatusLabel();

            this.menuStripMain.SuspendLayout();
            this.statusStripMain.SuspendLayout();
            this.SuspendLayout();

            // menuStripMain
            this.menuStripMain.Items.AddRange(new System.Windows.Forms.ToolStripItem[] {
                this.menuFile,
                this.menuAccounts,
                this.menuInventory,
                this.menuPurchases,
                this.menuSales,
                this.menuTreasury,
                this.menuReports
            });
            this.menuStripMain.Location = new System.Drawing.Point(0, 0);
            this.menuStripMain.Name = "menuStripMain";
            this.menuStripMain.Size = new System.Drawing.Size(1280, 24);
            this.menuStripMain.TabIndex = 0;
            this.menuStripMain.Text = "menuStrip1";

            // menuFile
            this.menuFile.DropDownItems.AddRange(new System.Windows.Forms.ToolStripItem[] {
                this.menuFileSettings,
                this.menuFileBackup,
                this.menuFileExit
            });
            this.menuFile.Text = "إدارة النظام";

            this.menuFileSettings.Text = "إعدادات الشركة والصلاحيات...";
            this.menuFileSettings.Click += new System.EventHandler(this.menuFileSettings_Click);

            this.menuFileBackup.Text = "النسخ الاحتياطي والاستعادة";
            this.menuFileBackup.Click += new System.EventHandler(this.menuFileBackup_Click);

            this.menuFileExit.Text = "خروج";
            this.menuFileExit.Click += (s, e) => this.Close();

            // menuAccounts
            this.menuAccounts.DropDownItems.AddRange(new System.Windows.Forms.ToolStripItem[] {
                this.menuAccountsTree,
                this.menuAccountsJournal
            });
            this.menuAccounts.Text = "الحسابات والأستاذ العام";

            this.menuAccountsTree.Text = "دليل الحسابات الشامل";
            this.menuAccountsTree.Click += (s, e) => new FrmChartOfAccounts().Show();

            this.menuAccountsJournal.Text = "قيد اليومية المزدوج";
            this.menuAccountsJournal.Click += (s, e) => new FrmJournalEntry().Show();

            // menuInventory
            this.menuInventory.DropDownItems.AddRange(new System.Windows.Forms.ToolStripItem[] {
                this.menuInventoryItems,
                this.menuInventoryTransfer,
                this.menuInventoryAdjustment
            });
            this.menuInventory.Text = "المخزون والمستودعات";
            this.menuInventoryItems.Text = "بطاقة الأصناف ووحدات القيص";
            this.menuInventoryTransfer.Text = "التحويل بين المستودعات";
            this.menuInventoryAdjustment.Text = "تسوية فروقات الجرد";

            // menuPurchases
            this.menuPurchases.DropDownItems.AddRange(new System.Windows.Forms.ToolStripItem[] {
                this.menuPurchasesInvoice,
                this.menuPurchasesReturn
            });
            this.menuPurchases.Text = "المشتريات والموردين";
            this.menuPurchasesInvoice.Text = "فاتورة المشتريات الرئيسية";
            this.menuPurchasesInvoice.Click += (s, e) => new FrmPurchaseInvoice().Show();
            this.menuPurchasesReturn.Text = "مرتجع المشتريات";

            // menuSales
            this.menuSales.DropDownItems.AddRange(new System.Windows.Forms.ToolStripItem[] {
                this.menuSalesPos,
                this.menuSalesInvoice,
                this.menuSalesShift
            });
            this.menuSales.Text = "المبيعات ونقطة البيع";
            this.menuSalesPos.Text = "شاشة الكاشير السريعة (POS)";
            this.menuSalesPos.Click += (s, e) => new FrmPos().Show();
            this.menuSalesInvoice.Text = "فاتورة مبيعات الشركات";
            this.menuSalesShift.Text = "إدارة الورديات و Z-Report";

            // menuTreasury
            this.menuTreasury.DropDownItems.AddRange(new System.Windows.Forms.ToolStripItem[] {
                this.menuTreasuryVoucher,
                this.menuTreasuryCheques
            });
            this.menuTreasury.Text = "الخزينة والبنوك";
            this.menuTreasuryVoucher.Text = "سندات القبض والصرف";
            this.menuTreasuryVoucher.Click += (s, e) => new FrmVoucher().Show();
            this.menuTreasuryCheques.Text = "إدارة الشيكات";

            // menuReports
            this.menuReports.DropDownItems.AddRange(new System.Windows.Forms.ToolStripItem[] {
                this.menuReportsStatements,
                this.menuReportsFinancial,
                this.menuReportsClosing
            });
            this.menuReports.Text = "التقارير والقوائم الختامية";
            this.menuReportsStatements.Text = "كشف الحساب التفصيلي";
            this.menuReportsFinancial.Text = "القوائم المالية (ميزان المراجعة / الدخل / الميزانية)";
            this.menuReportsFinancial.Click += (s, e) => new FrmFinancialStatements().Show();
            this.menuReportsClosing.Text = "إقفال السنة المالية وتدوير الأرصدة";

            // statusStripMain
            this.statusStripMain.Items.AddRange(new System.Windows.Forms.ToolStripItem[] {
                this.statusUser,
                this.statusBranch,
                this.statusTime
            });
            this.statusStripMain.Location = new System.Drawing.Point(0, 746);
            this.statusStripMain.Name = "statusStripMain";
            this.statusStripMain.Size = new System.Drawing.Size(1280, 22);

            this.statusUser.Text = "المستخدم: admin (مسؤول النظام)";
            this.statusBranch.Text = "الفرع: الفرع الرئيسي - الرياض";
            this.statusTime.Text = DateTime.Now.ToString("yyyy-MM-dd HH:mm");

            // FrmMain
            this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.ClientSize = new System.Drawing.Size(1280, 768);
            this.Controls.Add(this.statusStripMain);
            this.Controls.Add(this.menuStripMain);
            this.Font = new System.Drawing.Font("Segoe UI", 10F, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point);
            this.IsMdiContainer = true;
            this.MainMenuStrip = this.menuStripMain;
            this.RightToLeft = System.Windows.Forms.RightToLeft.Yes;
            this.RightToLeftLayout = true;
            this.Name = "FrmMain";
            this.Text = "نظام الإدارة المتكامل ERP - الواجهة الرئيسية";
            this.WindowState = System.Windows.Forms.FormWindowState.Maximized;

            this.menuStripMain.ResumeLayout(false);
            this.menuStripMain.PerformLayout();
            this.statusStripMain.ResumeLayout(false);
            this.statusStripMain.PerformLayout();
            this.ResumeLayout(false);
            this.PerformLayout();
        }

        private System.Windows.Forms.MenuStrip menuStripMain;
        private System.Windows.Forms.ToolStripMenuItem menuFile;
        private System.Windows.Forms.ToolStripMenuItem menuFileSettings;
        private System.Windows.Forms.ToolStripMenuItem menuFileBackup;
        private System.Windows.Forms.ToolStripMenuItem menuFileExit;
        private System.Windows.Forms.ToolStripMenuItem menuAccounts;
        private System.Windows.Forms.ToolStripMenuItem menuAccountsTree;
        private System.Windows.Forms.ToolStripMenuItem menuAccountsJournal;
        private System.Windows.Forms.ToolStripMenuItem menuInventory;
        private System.Windows.Forms.ToolStripMenuItem menuInventoryItems;
        private System.Windows.Forms.ToolStripMenuItem menuInventoryTransfer;
        private System.Windows.Forms.ToolStripMenuItem menuInventoryAdjustment;
        private System.Windows.Forms.ToolStripMenuItem menuPurchases;
        private System.Windows.Forms.ToolStripMenuItem menuPurchasesInvoice;
        private System.Windows.Forms.ToolStripMenuItem menuPurchasesReturn;
        private System.Windows.Forms.ToolStripMenuItem menuSales;
        private System.Windows.Forms.ToolStripMenuItem menuSalesPos;
        private System.Windows.Forms.ToolStripMenuItem menuSalesInvoice;
        private System.Windows.Forms.ToolStripMenuItem menuSalesShift;
        private System.Windows.Forms.ToolStripMenuItem menuTreasury;
        private System.Windows.Forms.ToolStripMenuItem menuTreasuryVoucher;
        private System.Windows.Forms.ToolStripMenuItem menuTreasuryCheques;
        private System.Windows.Forms.ToolStripMenuItem menuReports;
        private System.Windows.Forms.ToolStripMenuItem menuReportsStatements;
        private System.Windows.Forms.ToolStripMenuItem menuReportsFinancial;
        private System.Windows.Forms.ToolStripMenuItem menuReportsClosing;
        private System.Windows.Forms.StatusStrip statusStripMain;
        private System.Windows.Forms.ToolStripStatusLabel statusUser;
        private System.Windows.Forms.ToolStripStatusLabel statusBranch;
        private System.Windows.Forms.ToolStripStatusLabel statusTime;
    }
}
`;

// --- Interactive Simulator Component for FrmMain Navigator ---

export default function App() {
  const [activeTab, setActiveTab] = useState<'navigator' | 'frm_main_code'>('navigator');
  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  const modules = [
    { title: 'إدارة النظام والأمان', desc: 'إعدادات الشركة، الفروع، الأدوار، والصلاحيات (PermissionGuard)', icon: Settings, color: 'bg-slate-800 text-white' },
    { title: 'الحسابات والأستاذ العام', desc: 'دليل الحسابات، مراكز التكلفة، القيود المزدوجة، وقوائم ميزان المراجعة', icon: BookOpen, color: 'bg-purple-600 text-white' },
    { title: 'المخزون والمستودعات', desc: 'بطاقة الأصناف، الوحدات المتعددة، التحويلات، والتسويات الجردية', icon: Boxes, color: 'bg-amber-600 text-white' },
    { title: 'المشتريات والموردين', desc: 'فواتير المشتريات، الموردين، مصاريف الشحن، ومتوسط التكلفة المرجح', icon: ShoppingCart, color: 'bg-blue-600 text-white' },
    { title: 'المبيعات ونقطة البيع (POS)', desc: 'شاشة الكاشير السريعة باللمس والباركود، الورديات، واحتساب الـ COGS', icon: Monitor, color: 'bg-emerald-600 text-white' },
    { title: 'الخزينة والبنوك والسندات', desc: 'سندات القبض والصرف، التفقيط العربي، وإدارة الشيكات', icon: Wallet, color: 'bg-rose-600 text-white' },
    { title: 'التقارير والقوائم الختامية', desc: 'كشف الحساب، قائمة الدخل، الميزانية، إقرار الضريبة، وإقفال السنة', icon: BarChart3, color: 'bg-indigo-600 text-white' }
  ];

  const handleCopyCode = (code: string, tabName: string) => {
    navigator.clipboard.writeText(code);
    setCopiedTab(tabName);
    setTimeout(() => setCopiedTab(null), 2000);
  };

  const handleDownloadFile = (code: string, filename: string) => {
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col text-slate-950 font-sans" dir="rtl">
      {/* Top Header */}
      <header className="bg-slate-900 text-white px-6 py-4 flex flex-col md:flex-row items-center justify-between shadow-md gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2.5 rounded-xl shadow">
            <LayoutDashboard className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">ERP System - FrmMain (Parent Interface)</h1>
            <p className="text-xs text-slate-400">.NET 8 WinForms · MDI Container · MenuStrip · Role-Based Access Control</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1.5 bg-slate-800 p-1 rounded-xl border border-slate-700 overflow-x-auto max-w-full">
          <button
            onClick={() => setActiveTab('navigator')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${activeTab === 'navigator' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:text-white hover:bg-slate-700/50'}`}
          >
            <Play className="w-3.5 h-3.5" /> واجهة النظام الأم (FrmMain)
          </button>
          <button
            onClick={() => setActiveTab('frm_main_code')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${activeTab === 'frm_main_code' ? 'bg-blue-600 text-white shadow' : 'text-slate-300 hover:text-white hover:bg-slate-700/50'}`}
          >
            <FileCode className="w-3.5 h-3.5" /> FrmMain.Designer.cs
          </button>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        {/* NAVIGATOR TAB */}
        {activeTab === 'navigator' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-blue-500 rounded-full inline-block animate-pulse"></span>
                  <div>
                    <h2 className="text-base font-bold text-slate-800">الواجهة الأم الرئيسية للنظام (`FrmMain`)</h2>
                    <p className="text-xs text-slate-500">تحتوي على القائمة الرئيسية المنسدلة (`MenuStrip`) وشريط الحالة السفلي (`StatusStrip`) لربط جميع وحدات الـ ERP.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs bg-slate-50 px-3 py-2 rounded-xl border">
                  <span className="font-bold text-blue-600">المستخدم: admin</span>
                  <span>·</span>
                  <span className="text-slate-600">الفرع: الرياض</span>
                </div>
              </div>

              {/* Grid of All ERP Modules */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {modules.map((mod, idx) => {
                  const IconComp = mod.icon;
                  return (
                    <div key={idx} className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 flex flex-col justify-between hover:border-blue-500 hover:shadow-md transition-all">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className={`p-2.5 rounded-xl ${mod.color} shadow-sm`}>
                            <IconComp className="w-5 h-5" />
                          </div>
                          <h3 className="text-sm font-bold text-slate-900">{mod.title}</h3>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{mod.desc}</p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-blue-600">
                        <span>فتح الشاشة الرئيسية</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* CODE TAB */}
        {activeTab === 'frm_main_code' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[750px]">
            <div className="bg-slate-900 text-white px-6 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-bold">FrmMain.Designer.cs (Parent Interface)</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleCopyCode(FRM_MAIN_DESIGNER_CODE, 'frm_main_code')}
                  className="px-3 py-1 text-xs font-medium bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors flex items-center gap-1.5"
                >
                  {copiedTab === 'frm_main_code' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedTab === 'frm_main_code' ? 'تم النسخ!' : 'نسخ الكود'}
                </button>
                <button
                  onClick={() => handleDownloadFile(FRM_MAIN_DESIGNER_CODE, 'FrmMain.Designer.cs')}
                  className="px-3 py-1 text-xs font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> تحميل الملف
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-slate-950 p-6 text-slate-200 font-mono text-xs leading-relaxed">
              <pre className="whitespace-pre-wrap">{FRM_MAIN_DESIGNER_CODE}</pre>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
