import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  BarChart3, Layers, Zap, Database, Brain, 
  Shield, TrendingUp, DollarSign, Users, Server, 
  CheckCircle, AlertTriangle, ChevronRight,
  Target, Cpu, Lock
} from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('summary');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'summary', label: 'Executive Summary', icon: Target },
    { id: 'market', label: 'Market Context', icon: TrendingUp },
    { id: 'taxonomy', label: 'Platform Taxonomy', icon: Layers },
    { id: 'comparison', label: 'Comparison', icon: BarChart3 },
    { id: 'stack', label: 'Stack Architecture', icon: Server },
    { id: 'enterprise', label: 'Enterprise', icon: Shield },
    { id: 'recommendations', label: 'Recommendations', icon: CheckCircle },
    { id: 'risks', label: 'Risks & Gaps', icon: AlertTriangle },
  ];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      {/* Fixed Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/90 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-teal-600" />
            <span className="font-bold text-slate-800 text-sm md:text-base">AI Workflow Research</span>
          </div>
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  activeSection === item.id ? 'bg-teal-100 text-teal-700' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900 via-slate-900 to-indigo-900 opacity-95" />
        <div className="absolute inset-0" style={{ backgroundImage: 'url(/images/hero_workflow.png)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.15 }} />
        <div className="relative max-w-5xl mx-auto text-center">
          <Badge className="mb-6 bg-teal-500/20 text-teal-300 border-teal-500/30 hover:bg-teal-500/30">
            Research Report — July 2026
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            AI Workflow Platform Selection
            <span className="block text-teal-400 mt-2">A Comparative Analysis</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            Evaluating <strong className="text-white">Simplescraper</strong>, <strong className="text-white">n8n</strong>, <strong className="text-white">Langflow</strong>, and <strong className="text-white">Dify</strong> — not as competitors, but as complementary layers of a production AI workflow stack.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-400">
            <span className="flex items-center gap-1"><Users className="w-4 h-4" /> 15+ Sources</span>
            <span className="flex items-center gap-1"><Database className="w-4 h-4" /> 4 Platforms</span>
            <span className="flex items-center gap-1"><TrendingUp className="w-4 h-4" /> $55.7B Market by 2030</span>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12 space-y-20">
        {/* Executive Summary */}
        <section id="summary" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-teal-100 rounded-lg"><Target className="w-6 h-6 text-teal-700" /></div>
            <h2 className="text-3xl font-bold text-slate-900">Executive Summary</h2>
          </div>
          
          <Card className="border-l-4 border-l-teal-500 shadow-lg mb-6">
            <CardContent className="p-6">
              <p className="text-lg text-slate-700 leading-relaxed mb-4">
                <strong className="text-teal-700">The question is not which tool to choose — it is how to architect them together.</strong> Organizations evaluating low-code/no-code platforms for AI-driven business workflows often conflate three fundamentally different architectural layers: data extraction (Simplescraper), process orchestration (n8n), and agentic reasoning (Langflow, Dify).
              </p>
              <p className="text-slate-600 leading-relaxed">
                This analysis demonstrates that treating these as competing alternatives produces fragmented, unscalable systems. The evidence supports a <strong>layered stack architecture</strong> where each platform operates within its native domain, connected by API contracts.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-teal-50 to-white border-teal-200">
              <CardContent className="p-5">
                <DollarSign className="w-8 h-8 text-teal-600 mb-3" />
                <div className="text-3xl font-bold text-slate-900">$13.36B</div>
                <div className="text-sm text-slate-600">Low-code AI market (2025)</div>
                <Badge className="mt-2 bg-green-100 text-green-700">33.1% CAGR</Badge>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-indigo-50 to-white border-indigo-200">
              <CardContent className="p-5">
                <Zap className="w-8 h-8 text-indigo-600 mb-3" />
                <div className="text-3xl font-bold text-slate-900">$2.5B</div>
                <div className="text-sm text-slate-600">n8n valuation (Series C)</div>
                <Badge className="mt-2 bg-indigo-100 text-indigo-700">$180M raised</Badge>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-emerald-50 to-white border-emerald-200">
              <CardContent className="p-5">
                <Users className="w-8 h-8 text-emerald-600 mb-3" />
                <div className="text-3xl font-bold text-slate-900">131K+</div>
                <div className="text-sm text-slate-600">Dify GitHub stars</div>
                <Badge className="mt-2 bg-emerald-100 text-emerald-700">51st on GitHub</Badge>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-slate-900 text-white">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-teal-400" /> Key Insight
              </h3>
              <p className="text-slate-300 leading-relaxed">
                n8n and Dify are not competitors — they are complements separated by a fundamental mental model gap. <strong className="text-white">n8n is workflow-first</strong> ("something happened, now do these steps"); <strong className="text-white">Dify is LLM-first</strong> ("I want an AI that can answer questions and complete tasks"). Langflow occupies a specialized niche as the RAG experimentation canvas, while Simplescraper serves as the data ingestion gateway.
              </p>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* Market Context */}
        <section id="market" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 rounded-lg"><TrendingUp className="w-6 h-6 text-indigo-700" /></div>
            <h2 className="text-3xl font-bold text-slate-900">Market Context</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Market Size & Growth</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                The low-code AI platform market reached <strong>$13.36 billion in 2025</strong> and is accelerating at a 33.1% CAGR, projected to hit $55.7 billion by 2030. The AI agents segment is growing even faster at 46.3% CAGR.
              </p>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-indigo-500 mt-1 shrink-0" /> North America dominates with 41.8% market share</li>
                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-indigo-500 mt-1 shrink-0" /> 70% of new apps will use low-code/no-code by 2026</li>
                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-indigo-500 mt-1 shrink-0" /> Organizations report up to 90% reduction in dev time</li>
                <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-indigo-500 mt-1 shrink-0" /> Average savings: $187,000 per organization annually</li>
              </ul>
            </div>
            <img src="/images/chart_market.png" alt="Market Growth" className="rounded-xl shadow-lg w-full" />
          </div>

          <h3 className="text-xl font-bold text-slate-800 mb-4">Capital Flows & Investment Signals</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="border-l-4 border-l-teal-500">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-lg text-slate-900">n8n</h4>
                  <Badge className="bg-teal-100 text-teal-700">Series C</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div><div className="text-2xl font-bold text-teal-600">$180M</div><div className="text-xs text-slate-500">Raised</div></div>
                  <div><div className="text-2xl font-bold text-teal-600">$2.5B</div><div className="text-xs text-slate-500">Valuation</div></div>
                </div>
                <p className="text-xs text-slate-500 mt-3">Lead: Accel | Participants: NVentures (NVIDIA), Sequoia, Meritech</p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-emerald-500">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-lg text-slate-900">Dify</h4>
                  <Badge className="bg-emerald-100 text-emerald-700">Series Pre-A</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div><div className="text-2xl font-bold text-emerald-600">$30M</div><div className="text-xs text-slate-500">Raised</div></div>
                  <div><div className="text-2xl font-bold text-emerald-600">$180M</div><div className="text-xs text-slate-500">Valuation</div></div>
                </div>
                <p className="text-xs text-slate-500 mt-3">Lead: HSG | 1.4M+ machines, 280+ enterprises including Maersk, Novartis</p>
              </CardContent>
            </Card>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-lg text-slate-900">Langflow</h4>
                  <Badge className="bg-blue-100 text-blue-700">Acquired</Badge>
                </div>
                <p className="text-slate-600 text-sm">IBM acquired DataStax (Langflow's parent), bringing enterprise resources and watsonx.data integration to the platform.</p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-orange-500">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-lg text-slate-900">Simplescraper</h4>
                  <Badge className="bg-orange-100 text-orange-700">Bootstrapped</Badge>
                </div>
                <p className="text-slate-600 text-sm">90,000+ users, 4.6/5 rating. No VC funding — focused on profitable niche in web data extraction.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* Platform Taxonomy */}
        <section id="taxonomy" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-purple-100 rounded-lg"><Layers className="w-6 h-6 text-purple-700" /></div>
            <h2 className="text-3xl font-bold text-slate-900">Platform Taxonomy</h2>
          </div>

          <p className="text-slate-600 mb-6 leading-relaxed">
            The most common and costly mistake in AI workflow platform selection is <strong>category conflation</strong> — evaluating all four platforms as if they serve the same architectural function. They occupy four distinct layers of an AI-driven system.
          </p>

          <img src="/images/chart_positioning.png" alt="Platform Positioning" className="rounded-xl shadow-lg w-full mb-8" />

          <Tabs defaultValue="simplescraper" className="w-full">
            <TabsList className="grid grid-cols-4 mb-6">
              <TabsTrigger value="simplescraper" className="text-xs md:text-sm">Simplescraper</TabsTrigger>
              <TabsTrigger value="n8n" className="text-xs md:text-sm">n8n</TabsTrigger>
              <TabsTrigger value="langflow" className="text-xs md:text-sm">Langflow</TabsTrigger>
              <TabsTrigger value="dify" className="text-xs md:text-sm">Dify</TabsTrigger>
            </TabsList>
            
            <TabsContent value="simplescraper">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Database className="w-8 h-8 text-orange-500" />
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Simplescraper</h3>
                      <p className="text-sm text-orange-600 font-medium">Data Ingestion Layer</p>
                    </div>
                  </div>
                  <img src="/images/img_simplescraper.png" alt="Simplescraper" className="rounded-lg w-full mb-4" />
                  <p className="text-slate-600 mb-4">Chrome extension-based web scraping tool that converts unstructured web content into structured data formats and APIs. 90,000+ users, 4.6/5 rating.</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Key Features</h4>
                      <ul className="text-sm text-slate-600 space-y-1">
                        <li>• AI-powered visual data selection</li>
                        <li>• Automatic API generation per scrape</li>
                        <li>• Google Sheets, Airtable, Zapier integration</li>
                        <li>• Batch scraping (thousands of URLs)</li>
                        <li>• Scheduled scraping</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Pricing</h4>
                      <div className="text-sm text-slate-600 space-y-1">
                        <p><strong>Free:</strong> 100 credits</p>
                        <p><strong>Plus:</strong> $39/mo (6,000 credits)</p>
                        <p><strong>Pro:</strong> $70/mo (15,000 credits)</p>
                        <p><strong>Scale:</strong> $249/mo (100,000 credits)</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="n8n">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Zap className="w-8 h-8 text-teal-500" />
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">n8n</h3>
                      <p className="text-sm text-teal-600 font-medium">Orchestration Layer</p>
                    </div>
                  </div>
                  <img src="/images/img_n8n.png" alt="n8n" className="rounded-lg w-full mb-4" />
                  <p className="text-slate-600 mb-4">Workflow automation platform with 400+ integrations, visual node-based builder, and AI agent support. 90,000+ GitHub stars, 700,000+ community members.</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Key Features</h4>
                      <ul className="text-sm text-slate-600 space-y-1">
                        <li>• 400+ pre-built integrations</li>
                        <li>• JavaScript/Python code nodes</li>
                        <li>• Queue mode: 220 execs/sec</li>
                        <li>• AI Agent nodes (LangChain)</li>
                        <li>• Self-hosted: free, unlimited</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Pricing</h4>
                      <div className="text-sm text-slate-600 space-y-1">
                        <p><strong>Self-hosted:</strong> Free (unlimited)</p>
                        <p><strong>Starter Cloud:</strong> $20/mo</p>
                        <p><strong>Pro Cloud:</strong> $50/mo</p>
                        <p><strong>Enterprise:</strong> Custom</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="langflow">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Cpu className="w-8 h-8 text-blue-500" />
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Langflow</h3>
                      <p className="text-sm text-blue-600 font-medium">RAG Experimentation Layer</p>
                    </div>
                  </div>
                  <img src="/images/img_langflow.png" alt="Langflow" className="rounded-lg w-full mb-4" />
                  <p className="text-slate-600 mb-4">Visual interface for building LangChain pipelines. Now part of IBM via DataStax acquisition. 10+ vector database integrations. Best for R&D and RAG prototyping.</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Key Features</h4>
                      <ul className="text-sm text-slate-600 space-y-1">
                        <li>• 10+ vector database support</li>
                        <li>• MCP client/server native</li>
                        <li>• GraphRAG capabilities</li>
                        <li>• Visual pipeline debugging</li>
                        <li>• Voice mode (experimental)</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Positioning</h4>
                      <div className="text-sm text-slate-600 space-y-1">
                        <p><strong>License:</strong> MIT (open source)</p>
                        <p><strong>Best for:</strong> AI/DS teams</p>
                        <p><strong>Not for:</strong> Business automation</p>
                        <p><strong>Cloud:</strong> SOC 2 certified</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="dify">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Brain className="w-8 h-8 text-emerald-500" />
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Dify</h3>
                      <p className="text-sm text-emerald-600 font-medium">Agentic Backend Layer</p>
                    </div>
                  </div>
                  <img src="/images/img_dify.png" alt="Dify" className="rounded-lg w-full mb-4" />
                  <p className="text-slate-600 mb-4">LLM application development platform with built-in RAG, agent framework, and LLMOps. 131,000+ GitHub stars, 1.4M machines, 280+ enterprises.</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Key Features</h4>
                      <ul className="text-sm text-slate-600 space-y-1">
                        <li>• Full RAG pipeline (ingest → retrieve)</li>
                        <li>• 100+ LLM providers</li>
                        <li>• Native agent framework (ReAct)</li>
                        <li>• LLMOps: tracing, cost tracking</li>
                        <li>• Human-in-the-loop nodes</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 mb-2">Pricing</h4>
                      <div className="text-sm text-slate-600 space-y-1">
                        <p><strong>Self-hosted:</strong> Free (full features)</p>
                        <p><strong>Professional:</strong> $59/mo</p>
                        <p><strong>Team:</strong> $159/mo</p>
                        <p><strong>Enterprise:</strong> Custom</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <Separator />

        {/* Comparison */}
        <section id="comparison" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-amber-100 rounded-lg"><BarChart3 className="w-6 h-6 text-amber-700" /></div>
            <h2 className="text-3xl font-bold text-slate-900">Multi-Dimensional Comparison</h2>
          </div>

          <img src="/images/chart_radar.png" alt="Capability Radar" className="rounded-xl shadow-lg w-full mb-8" />

          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Detailed Feature Matrix</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="w-full">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-2 px-3 font-semibold text-slate-700">Dimension</th>
                      <th className="text-center py-2 px-3 font-semibold text-orange-600">Simplescraper</th>
                      <th className="text-center py-2 px-3 font-semibold text-teal-600">n8n</th>
                      <th className="text-center py-2 px-3 font-semibold text-blue-600">Langflow</th>
                      <th className="text-center py-2 px-3 font-semibold text-emerald-600">Dify</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-600">
                    <tr className="border-b border-slate-100"><td className="py-2 px-3 font-medium">Primary Paradigm</td><td className="text-center">Data extraction</td><td className="text-center">Workflow-first</td><td className="text-center">Agent/RAG canvas</td><td className="text-center">LLM-first</td></tr>
                    <tr className="border-b border-slate-100 bg-slate-50"><td className="py-2 px-3 font-medium">GitHub Stars</td><td className="text-center">N/A</td><td className="text-center">90,000+</td><td className="text-center">~30,000+</td><td className="text-center">131,000+</td></tr>
                    <tr className="border-b border-slate-100"><td className="py-2 px-3 font-medium">License</td><td className="text-center">Proprietary</td><td className="text-center">Fair-code</td><td className="text-center">MIT</td><td className="text-center">Apache 2.0</td></tr>
                    <tr className="border-b border-slate-100 bg-slate-50"><td className="py-2 px-3 font-medium">Self-hosted</td><td className="text-center">No</td><td className="text-center">Yes (free)</td><td className="text-center">Yes (free)</td><td className="text-center">Yes (free)</td></tr>
                    <tr className="border-b border-slate-100"><td className="py-2 px-3 font-medium">Integrations</td><td className="text-center">Sheets, Airtable</td><td className="text-center">400+ nodes</td><td className="text-center">LLM + Vector DB</td><td className="text-center">700+ plugins</td></tr>
                    <tr className="border-b border-slate-100 bg-slate-50"><td className="py-2 px-3 font-medium">Built-in RAG</td><td className="text-center">None</td><td className="text-center">None</td><td className="text-center">Full pipeline</td><td className="text-center">Full pipeline</td></tr>
                    <tr className="border-b border-slate-100"><td className="py-2 px-3 font-medium">Agent Framework</td><td className="text-center">None</td><td className="text-center">Via LangChain</td><td className="text-center">ReAct, multi-agent</td><td className="text-center">Native ReAct</td></tr>
                    <tr className="border-b border-slate-100 bg-slate-50"><td className="py-2 px-3 font-medium">Observability</td><td className="text-center">Basic logs</td><td className="text-center">Execution logs</td><td className="text-center">Traces + Inspection</td><td className="text-center">Full LLM tracing</td></tr>
                    <tr className="border-b border-slate-100"><td className="py-2 px-3 font-medium">SOC 2 Type 2</td><td className="text-center">No</td><td className="text-center">Yes</td><td className="text-center">Yes (cloud)</td><td className="text-center">Yes</td></tr>
                    <tr className="bg-slate-50"><td className="py-2 px-3 font-medium">Min. RAM</td><td className="text-center">N/A</td><td className="text-center">2-4 GB</td><td className="text-center">6-8 GB</td><td className="text-center">6-8 GB</td></tr>
                  </tbody>
                </table>
              </ScrollArea>
            </CardContent>
          </Card>

          <h3 className="text-lg font-bold text-slate-800 mb-4">Performance Benchmarks</h3>
          <div className="grid md:grid-cols-4 gap-4">
            <Card className="text-center">
              <CardContent className="p-5">
                <div className="text-3xl font-bold text-teal-600">220</div>
                <div className="text-sm text-slate-600">execs/sec (n8n single instance)</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-5">
                <div className="text-3xl font-bold text-teal-600">&lt;1.2s</div>
                <div className="text-sm text-slate-600">latency @ 200 VU (n8n)</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-5">
                <div className="text-3xl font-bold text-emerald-600">100+</div>
                <div className="text-sm text-slate-600">LLM providers (Dify)</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-5">
                <div className="text-3xl font-bold text-blue-600">10+</div>
                <div className="text-sm text-slate-600">vector DBs (Langflow)</div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* Stack Architecture */}
        <section id="stack" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-rose-100 rounded-lg"><Server className="w-6 h-6 text-rose-700" /></div>
            <h2 className="text-3xl font-bold text-slate-900">Recommended Stack Architecture</h2>
          </div>

          <Card className="mb-6 border-l-4 border-l-teal-500">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-3">The Integration-Over-Selection Pattern</h3>
              <p className="text-slate-600 leading-relaxed">
                The evidence supports a <strong>three-layer stack</strong> where each platform operates within its native domain. This hybrid approach leverages each platform's strengths while avoiding the fragility of monolithic single-tool deployments.
              </p>
            </CardContent>
          </Card>

          <img src="/images/chart_stack.png" alt="Stack Architecture" className="rounded-xl shadow-lg w-full mb-8" />

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="bg-gradient-to-b from-orange-50 to-white border-orange-200">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Database className="w-5 h-5 text-orange-600" />
                  <h4 className="font-bold text-slate-900">Layer 1: Ingestion</h4>
                </div>
                <p className="text-sm text-slate-600 mb-2"><strong>Simplescraper</strong> converts unstructured web data into clean JSON/APIs.</p>
                <Badge className="bg-orange-100 text-orange-700 text-xs">$39-249/mo</Badge>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-b from-emerald-50 to-white border-emerald-200">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Brain className="w-5 h-5 text-emerald-600" />
                  <h4 className="font-bold text-slate-900">Layer 2: Reasoning</h4>
                </div>
                <p className="text-sm text-slate-600 mb-2"><strong>Dify</strong> handles RAG retrieval, agent orchestration, and LLM processing.</p>
                <Badge className="bg-emerald-100 text-emerald-700 text-xs">Free self-hosted</Badge>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-b from-teal-50 to-white border-teal-200">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-5 h-5 text-teal-600" />
                  <h4 className="font-bold text-slate-900">Layer 3: Orchestration</h4>
                </div>
                <p className="text-sm text-slate-600 mb-2"><strong>n8n</strong> triggers processes, routes data, and integrates with 400+ services.</p>
                <Badge className="bg-teal-100 text-teal-700 text-xs">Free self-hosted</Badge>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-slate-50 border-dashed border-2">
            <CardContent className="p-6">
              <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-purple-600" /> R&D Layer: Langflow
              </h4>
              <p className="text-slate-600 text-sm">
                <strong>Langflow</strong> serves as the experimentation canvas for advanced RAG pipeline design. AI/data science teams prototype chunking strategies, retrieval approaches, and multi-agent flows. Validated patterns deploy into Dify for production. Langflow is <strong>not recommended for stable production delivery</strong>.
              </p>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* Enterprise */}
        <section id="enterprise" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-100 rounded-lg"><Shield className="w-6 h-6 text-red-700" /></div>
            <h2 className="text-3xl font-bold text-slate-900">Enterprise Considerations</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Lock className="w-5 h-5" /> Security & Compliance</CardTitle></CardHeader>
              <CardContent>
                <table className="w-full text-sm">
                  <thead><tr className="border-b"><th className="text-left py-1">Feature</th><th className="text-center">n8n</th><th className="text-center">Dify</th></tr></thead>
                  <tbody className="text-slate-600">
                    <tr className="border-b"><td className="py-1">SSO/SAML</td><td className="text-center text-green-600">Enterprise</td><td className="text-center text-green-600">Enterprise</td></tr>
                    <tr className="border-b"><td className="py-1">SOC 2 Type 2</td><td className="text-center text-green-600">Yes</td><td className="text-center text-green-600">Yes</td></tr>
                    <tr className="border-b"><td className="py-1">ISO 27001</td><td className="text-center text-red-400">No</td><td className="text-center text-green-600">Yes</td></tr>
                    <tr className="border-b"><td className="py-1">GDPR</td><td className="text-center text-green-600">Yes</td><td className="text-center text-green-600">Yes</td></tr>
                    <tr><td className="py-1">Audit Logs</td><td className="text-center text-green-600">Enterprise</td><td className="text-center text-green-600">Enterprise</td></tr>
                  </tbody>
                </table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-lg flex items-center gap-2"><DollarSign className="w-5 h-5" /> TCO Analysis (12 months)</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                    <span className="text-slate-700">n8n (self-hosted)</span>
                    <span className="font-bold text-slate-900">~$42K</span>
                  </div>
                  <div className="text-xs text-slate-500 px-2">$0 platform + $6K infra + $36K eng time</div>
                  <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                    <span className="text-slate-700">Dify (self-hosted)</span>
                    <span className="font-bold text-slate-900">~$32K</span>
                  </div>
                  <div className="text-xs text-slate-500 px-2">$0 platform + $8K infra + $24K eng time</div>
                  <div className="flex justify-between items-center p-2 bg-slate-50 rounded">
                    <span className="text-slate-700">Simplescraper (cloud)</span>
                    <span className="font-bold text-slate-900">$468-$2,988</span>
                  </div>
                  <div className="text-xs text-slate-500 px-2">$39-$249/mo, no engineering required</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* Recommendations */}
        <section id="recommendations" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-100 rounded-lg"><CheckCircle className="w-6 h-6 text-green-700" /></div>
            <h2 className="text-3xl font-bold text-slate-900">Use-Case Recommendations</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100">
                  <th className="text-left py-3 px-4 font-bold text-slate-800 rounded-tl-lg">Scenario</th>
                  <th className="text-center py-3 px-4 font-bold text-slate-800">Primary</th>
                  <th className="text-center py-3 px-4 font-bold text-slate-800">Supporting</th>
                  <th className="text-left py-3 px-4 font-bold text-slate-800 rounded-tr-lg">Rationale</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr className="border-b border-slate-100"><td className="py-3 px-4 font-medium">RAG-based customer support</td><td className="text-center"><Badge className="bg-emerald-100 text-emerald-700">Dify</Badge></td><td className="text-center"><Badge className="bg-teal-100 text-teal-700">n8n</Badge></td><td className="py-3 px-4 text-xs">Dify's native RAG + agent mode; n8n routes to CRM</td></tr>
                <tr className="border-b border-slate-100 bg-slate-50"><td className="py-3 px-4 font-medium">Data-driven outbound sales</td><td className="text-center"><Badge className="bg-orange-100 text-orange-700">Simplescraper</Badge> <Badge className="bg-teal-100 text-teal-700">n8n</Badge></td><td className="text-center"><Badge className="bg-emerald-100 text-emerald-700">Dify</Badge></td><td className="py-3 px-4 text-xs">Extract leads, orchestrate, personalize with AI</td></tr>
                <tr className="border-b border-slate-100"><td className="py-3 px-4 font-medium">Cross-system automation</td><td className="text-center"><Badge className="bg-teal-100 text-teal-700">n8n</Badge></td><td className="text-center"><Badge className="bg-emerald-100 text-emerald-700">Dify</Badge></td><td className="py-3 px-4 text-xs">400+ integrations; Dify for AI classification</td></tr>
                <tr className="border-b border-slate-100 bg-slate-50"><td className="py-3 px-4 font-medium">Document intelligence</td><td className="text-center"><Badge className="bg-blue-100 text-blue-700">Langflow</Badge> → <Badge className="bg-emerald-100 text-emerald-700">Dify</Badge></td><td className="text-center"><Badge className="bg-teal-100 text-teal-700">n8n</Badge></td><td className="py-3 px-4 text-xs">Prototype RAG in Langflow, deploy in Dify</td></tr>
                <tr className="border-b border-slate-100"><td className="py-3 px-4 font-medium">Competitive intelligence</td><td className="text-center"><Badge className="bg-orange-100 text-orange-700">Simplescraper</Badge></td><td className="text-center"><Badge className="bg-teal-100 text-teal-700">n8n</Badge></td><td className="py-3 px-4 text-xs">Extract pricing/data, distribute to stakeholders</td></tr>
                <tr className="bg-slate-50"><td className="py-3 px-4 font-medium">Event-driven AI workflows</td><td className="text-center"><Badge className="bg-teal-100 text-teal-700">n8n</Badge></td><td className="text-center"><Badge className="bg-emerald-100 text-emerald-700">Dify</Badge></td><td className="py-3 px-4 text-xs">n8n triggers; Dify processes; n8n routes output</td></tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-4">Prioritized Action Plan</h3>
          <div className="space-y-3">
            {[
              { p: 'P0', action: 'Map your data pipeline — identify bottleneck layer', time: 'Week 1', color: 'bg-red-100 text-red-700' },
              { p: 'P0', action: 'Audit current tool stack for overlap/gaps', time: 'Week 1-2', color: 'bg-red-100 text-red-700' },
              { p: 'P1', action: 'Deploy n8n + Dify integration MVP', time: 'Week 2-3', color: 'bg-amber-100 text-amber-700' },
              { p: 'P1', action: 'Evaluate Simplescraper for web data needs', time: 'Week 2', color: 'bg-amber-100 text-amber-700' },
              { p: 'P2', action: 'Observability audit across platform boundaries', time: 'Week 4', color: 'bg-blue-100 text-blue-700' },
              { p: 'P2', action: 'Langflow trial for RAG prototyping (if applicable)', time: 'Week 4-6', color: 'bg-blue-100 text-blue-700' },
              { p: 'P3', action: 'Performance benchmark vs. pure-code approach', time: 'Month 2', color: 'bg-slate-100 text-slate-700' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-white rounded-lg border border-slate-200">
                <Badge className={item.color + ' shrink-0'}>{item.p}</Badge>
                <span className="text-slate-700 flex-1">{item.action}</span>
                <span className="text-xs text-slate-500 shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        {/* Risks */}
        <section id="risks" className="scroll-mt-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-amber-100 rounded-lg"><AlertTriangle className="w-6 h-6 text-amber-700" /></div>
            <h2 className="text-3xl font-bold text-slate-900">Risks, Gaps & Conclusion</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="border-l-4 border-l-red-400">
              <CardContent className="p-5">
                <h4 className="font-bold text-slate-900 mb-2">Platform Lock-in</h4>
                <p className="text-sm text-slate-600">Moving complex logic out of Dify/Langflow requires rewriting configurations. n8n mitigates through exportable JSON.</p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-amber-400">
              <CardContent className="p-5">
                <h4 className="font-bold text-slate-900 mb-2">Orchestration Complexity</h4>
                <p className="text-sm text-slate-600">Multi-tool stacks introduce failure points at integration boundaries. Unified observability is not available.</p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-orange-400">
              <CardContent className="p-5">
                <h4 className="font-bold text-slate-900 mb-2">Model Cost Volatility</h4>
                <p className="text-sm text-slate-600">Dify's LLM API costs fluctuate. Cloud tiers have credit limits that may constrain high-volume apps.</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Final Assessment</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <strong className="text-white">Confidence in stack architecture: 0.90.</strong> The evidence consistently supports the layered approach. These tools are not alternatives to choose between, but layers to compose together.
                  </p>
                  <p className="text-slate-300 leading-relaxed">
                    Start with <strong className="text-teal-400">n8n + Dify</strong> as the core stack, add <strong className="text-orange-400">Simplescraper</strong> for web data, and introduce <strong className="text-blue-400">Langflow</strong> for R&D. This minimizes initial complexity while preserving optionality.
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg">
                    <span>n8n confidence</span>
                    <span className="font-bold text-teal-400">0.95</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg">
                    <span>Dify confidence</span>
                    <span className="font-bold text-emerald-400">0.90</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg">
                    <span>Langflow confidence</span>
                    <span className="font-bold text-blue-400">0.80</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg">
                    <span>Simplescraper confidence</span>
                    <span className="font-bold text-orange-400">0.90</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-white/20 text-center">
                <p className="text-lg text-teal-400 font-semibold">
                  The question was never which tool wins — it was how to build a pipeline that works.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="text-center text-slate-500 text-sm py-8 border-t border-slate-200">
          <p>Research completed July 16, 2026 | 15+ sources analyzed | Market data from Technavio, Fortune Business Insights, PitchBook</p>
          <p className="mt-2">Funding data from verified SEC filings, press releases, and venture databases.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
