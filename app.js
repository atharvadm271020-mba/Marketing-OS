import * as components from './components.js';
import * as ai from './ai.js';

class MarketingApp {
  constructor() {
    this.state = {
      user: JSON.parse(localStorage.getItem('marketingos_user')) || null,
      currentRoute: localStorage.getItem('marketingos_route') || 'dashboard',
      theme: localStorage.getItem('marketingos_theme') || 'light',
      sidebarOpen: false,

      // Milestone 2 Inputs & Results
      brandInputs: JSON.parse(localStorage.getItem('marketingos_brand_inputs')) || {},
      brandResult: JSON.parse(localStorage.getItem('marketingos_brand_result')) || null,
      
      swotInputs: JSON.parse(localStorage.getItem('marketingos_swot_inputs')) || {},
      swotResult: JSON.parse(localStorage.getItem('marketingos_swot_result')) || null,

      stpInputs: JSON.parse(localStorage.getItem('marketingos_stp_inputs')) || {},
      stpResult: JSON.parse(localStorage.getItem('marketingos_stp_result')) || null,

      // Milestone 3 Inputs & Results
      personaInputs: JSON.parse(localStorage.getItem('marketingos_persona_inputs')) || {},
      personaResult: JSON.parse(localStorage.getItem('marketingos_persona_result')) || [],
      activePersonaTab: 0,

      competitorInputs: JSON.parse(localStorage.getItem('marketingos_competitor_inputs')) || {},
      competitorResult: JSON.parse(localStorage.getItem('marketingos_competitor_result')) || null,

      // Milestone 4 Inputs & Results
      campaignInputs: JSON.parse(localStorage.getItem('marketingos_campaign_inputs')) || {},
      campaignResult: JSON.parse(localStorage.getItem('marketingos_campaign_result')) || null,

      contentInputs: JSON.parse(localStorage.getItem('marketingos_content_inputs')) || {},
      contentResult: JSON.parse(localStorage.getItem('marketingos_content_result')) || null,
      contentIsEditing: false,

      budgetInputs: JSON.parse(localStorage.getItem('marketingos_budget_inputs')) || {},
      budgetResult: JSON.parse(localStorage.getItem('marketingos_budget_result')) || null,

      // Milestone 5 Data Analytics Inputs & Results
      perfDashboardResult: JSON.parse(localStorage.getItem('marketingos_perf_dashboard_result')) || null,
      perfDashboardError: null,

      reviewResult: JSON.parse(localStorage.getItem('marketingos_review_result')) || null,
      reviewError: null,

      projectHistory: JSON.parse(localStorage.getItem('marketingos_history')) || []
    };
    
    this.components = components;
    
    if (!this.state.user) {
      this.state.currentRoute = 'login';
    }
  }

  init() {
    document.documentElement.setAttribute('data-theme', this.state.theme);
    this.render();
  }

  setState(updates) {
    this.state = { ...this.state, ...updates };
    this.render();
    
    // Post-render lifecycles for Chart.js mounts
    if (this.state.currentRoute === 'budget' && this.state.budgetResult) {
      this.renderBudgetChart();
    }
    if (this.state.currentRoute === 'marketing-dashboard' && this.state.perfDashboardResult) {
      this.renderPerformanceCharts();
    }
    if (this.state.currentRoute === 'review' && this.state.reviewResult) {
      this.renderReviewSentimentChart();
    }
  }

  navigate(route) {
    if (!this.state.user && route !== 'login') {
      route = 'login';
    }
    localStorage.setItem('marketingos_route', route);
    this.setState({ currentRoute: route, sidebarOpen: false });
  }

  toggleTheme() {
    const nextTheme = this.state.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('marketingos_theme', nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    this.state.theme = nextTheme;
    this.render();
  }

  handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const errorEl = document.getElementById('auth-error-message');
    
    if (errorEl) {
      errorEl.style.display = 'none';
      errorEl.textContent = '';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      this.showLoginError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      this.showLoginError('Password must be at least 6 characters long.');
      return;
    }

    const mockUser = { email };
    localStorage.setItem('marketingos_user', JSON.stringify(mockUser));
    this.setState({ user: mockUser, currentRoute: 'dashboard' });
  }

  handleGoogleLogin() {
    const mockUser = { email: 'executive.user@gmail.com' };
    localStorage.setItem('marketingos_user', JSON.stringify(mockUser));
    this.setState({ user: mockUser, currentRoute: 'dashboard' });
  }

  showLoginError(message) {
    const errorEl = document.getElementById('auth-error-message');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.style.display = 'block';
    }
  }

  logout() {
    localStorage.removeItem('marketingos_user');
    localStorage.removeItem('marketingos_route');
    this.setState({ user: null, currentRoute: 'login' });
  }

  toggleSidebar() {
    this.setState({ sidebarOpen: !this.state.sidebarOpen });
  }

  showLoadingState(viewMountPoint) {
    viewMountPoint.innerHTML = `
      <div class="view-container">
        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:400px;">
          <div style="width:48px; height:48px; border:4px solid var(--border-color); border-top-color:var(--primary); border-radius:50%; animation: spin 1s linear infinite; margin-bottom:16px;"></div>
          <h3 style="font-weight:700;">AI Consulting Engine Thinking...</h3>
          <p style="color:var(--text-secondary); font-size:0.9rem; margin-top:8px;">Structuring analytical positioning models...</p>
        </div>
      </div>
      <style>
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      </style>
    `;
  }

  runBrandAnalysis(event) {
    event.preventDefault();
    const brandName = document.getElementById('brand-name').value;
    const industry = document.getElementById('brand-industry').value;
    const productName = document.getElementById('brand-product').value;
    const targetAudience = document.getElementById('brand-audience').value;
    const mission = document.getElementById('brand-mission').value;
    const vision = document.getElementById('brand-vision').value;
    const usp = document.getElementById('brand-usp').value;

    const brandInputs = { brandName, industry, productName, targetAudience, mission, vision, usp };
    localStorage.setItem('marketingos_brand_inputs', JSON.stringify(brandInputs));
    this.state.brandInputs = brandInputs;

    const mount = document.getElementById('view-mount-point');
    this.showLoadingState(mount);

    setTimeout(() => {
      const result = ai.generateBrandAnalysis(brandInputs);
      localStorage.setItem('marketingos_brand_result', JSON.stringify(result));
      this.setState({ brandResult: result });
    }, 1200);
  }

  editBrandReport() {
    alert('You can edit the input fields on the left pane and regenerate at any time to update your report values.');
  }

  saveBrandReport() {
    if (!this.state.brandResult) return;
    const report = {
      type: 'Brand Analysis',
      brand: this.state.brandInputs.brandName,
      timestamp: new Date().toLocaleString(),
      id: Date.now()
    };
    const history = [report, ...this.state.projectHistory];
    localStorage.setItem('marketingos_history', JSON.stringify(history));
    this.setState({ projectHistory: history });
    alert('Brand Analysis saved to Project History!');
  }

  runSWOTAnalysis(event) {
    event.preventDefault();
    const brandName = document.getElementById('swot-brand-name').value;
    const productName = document.getElementById('swot-product-name').value;

    const swotInputs = { brandName, productName };
    localStorage.setItem('marketingos_swot_inputs', JSON.stringify(swotInputs));
    this.state.swotInputs = swotInputs;

    const mount = document.getElementById('view-mount-point');
    this.showLoadingState(mount);

    setTimeout(() => {
      const result = ai.generateSWOTAnalysis(swotInputs);
      localStorage.setItem('marketingos_swot_result', JSON.stringify(result));
      this.setState({ swotResult: result });
    }, 1200);
  }

  loadBrandToSWOT() {
    if (this.state.brandInputs.brandName) {
      this.setState({
        swotInputs: {
          brandName: this.state.brandInputs.brandName,
          productName: this.state.brandInputs.productName
        }
      });
    } else {
      alert('No active Brand Analysis found. Please fill in the Brand Analysis module first.');
    }
  }

  saveSwotReport() {
    if (!this.state.swotResult) return;
    const report = {
      type: 'SWOT Analysis',
      brand: this.state.swotInputs.brandName,
      timestamp: new Date().toLocaleString(),
      id: Date.now()
    };
    const history = [report, ...this.state.projectHistory];
    localStorage.setItem('marketingos_history', JSON.stringify(history));
    this.setState({ projectHistory: history });
    alert('SWOT Analysis saved to Project History!');
  }

  runSTPAnalysis(event) {
    event.preventDefault();
    const brandName = document.getElementById('stp-brand-name').value;
    const targetAudience = document.getElementById('stp-audience').value;

    const stpInputs = { brandName, targetAudience };
    localStorage.setItem('marketingos_stp_inputs', JSON.stringify(stpInputs));
    this.state.stpInputs = stpInputs;

    const mount = document.getElementById('view-mount-point');
    this.showLoadingState(mount);

    setTimeout(() => {
      const result = ai.generateSTPAnalysis(stpInputs);
      localStorage.setItem('marketingos_stp_result', JSON.stringify(result));
      this.setState({ stpResult: result });
    }, 1200);
  }

  loadBrandToSTP() {
    if (this.state.brandInputs.brandName) {
      this.setState({
        stpInputs: {
          brandName: this.state.brandInputs.brandName,
          targetAudience: this.state.brandInputs.targetAudience
        }
      });
    } else {
      alert('No active Brand Analysis found. Please fill in the Brand Analysis module first.');
    }
  }

  saveStpReport() {
    if (!this.state.stpResult) return;
    const report = {
      type: 'STP Analysis',
      brand: this.state.stpInputs.brandName,
      timestamp: new Date().toLocaleString(),
      id: Date.now()
    };
    const history = [report, ...this.state.projectHistory];
    localStorage.setItem('marketingos_history', JSON.stringify(history));
    this.setState({ projectHistory: history });
    alert('STP Analysis saved to Project History!');
  }

  runPersonaGenerator(event) {
    event.preventDefault();
    const industry = document.getElementById('persona-industry').value;
    const ageGroup = document.getElementById('persona-age').value;
    const location = document.getElementById('persona-location').value;
    const productName = document.getElementById('persona-product').value;
    const price = document.getElementById('persona-price').value;

    const personaInputs = { industry, ageGroup, location, productName, price };
    localStorage.setItem('marketingos_persona_inputs', JSON.stringify(personaInputs));
    this.state.personaInputs = personaInputs;

    const mount = document.getElementById('view-mount-point');
    this.showLoadingState(mount);

    setTimeout(() => {
      const result = ai.generateCustomerPersonas(personaInputs);
      localStorage.setItem('marketingos_persona_result', JSON.stringify(result));
      this.setState({ personaResult: result, activePersonaTab: 0 });
    }, 1200);
  }

  loadBrandToPersona() {
    if (this.state.brandInputs.brandName) {
      this.setState({
        personaInputs: {
          industry: this.state.brandInputs.industry,
          productName: this.state.brandInputs.productName,
          price: "$100"
        }
      });
    } else {
      alert('No active Brand Analysis found. Please fill in the Brand Analysis module first.');
    }
  }

  setActivePersonaTab(idx) {
    this.setState({ activePersonaTab: idx });
  }

  runCompetitorAnalysis(event) {
    event.preventDefault();
    const competitors = document.getElementById('competitor-list').value;

    const competitorInputs = { competitors };
    localStorage.setItem('marketingos_competitor_inputs', JSON.stringify(competitorInputs));
    this.state.competitorInputs = competitorInputs;

    const mount = document.getElementById('view-mount-point');
    this.showLoadingState(mount);

    setTimeout(() => {
      const result = ai.generateCompetitorAnalysis(competitorInputs);
      localStorage.setItem('marketingos_competitor_result', JSON.stringify(result));
      this.setState({ competitorResult: result });
    }, 1200);
  }

  saveCompetitorReport() {
    if (!this.state.competitorResult) return;
    const report = {
      type: 'Competitor Analysis',
      brand: this.state.competitorInputs.competitors,
      timestamp: new Date().toLocaleString(),
      id: Date.now()
    };
    const history = [report, ...this.state.projectHistory];
    localStorage.setItem('marketingos_history', JSON.stringify(history));
    this.setState({ projectHistory: history });
    alert('Competitor Analysis saved to Project History!');
  }

  runCampaignPlanner(event) {
    event.preventDefault();
    const objective = document.getElementById('campaign-objective').value;
    const budget = document.getElementById('campaign-budget').value;
    const duration = document.getElementById('campaign-duration').value;
    const location = document.getElementById('campaign-location').value;
    const platform = document.getElementById('campaign-platform').value;

    const campaignInputs = { objective, budget, duration, location, platform };
    localStorage.setItem('marketingos_campaign_inputs', JSON.stringify(campaignInputs));
    this.state.campaignInputs = campaignInputs;

    const mount = document.getElementById('view-mount-point');
    this.showLoadingState(mount);

    setTimeout(() => {
      const result = ai.generateCampaignPlan(campaignInputs);
      localStorage.setItem('marketingos_campaign_result', JSON.stringify(result));
      this.setState({ campaignResult: result });
    }, 1200);
  }

  loadBrandToCampaign() {
    if (this.state.brandInputs.brandName) {
      this.setState({
        campaignInputs: {
          objective: "Promote " + this.state.brandInputs.productName,
          budget: 10000,
          duration: "4 weeks",
          location: "Global",
          platform: "Meta Ads"
        }
      });
    } else {
      alert('No active Brand Analysis found. Please fill in the Brand Analysis module first.');
    }
  }

  saveCampaignReport() {
    if (!this.state.campaignResult) return;
    const report = {
      type: 'Campaign Plan',
      brand: this.state.campaignInputs.objective,
      timestamp: new Date().toLocaleString(),
      id: Date.now()
    };
    const history = [report, ...this.state.projectHistory];
    localStorage.setItem('marketingos_history', JSON.stringify(history));
    this.setState({ projectHistory: history });
    alert('Campaign Plan saved to Project History!');
  }

  runContentGenerator(event) {
    event.preventDefault();
    const productName = document.getElementById('content-product').value;
    const channel = document.getElementById('content-channel').value;

    const contentInputs = { productName, channel };
    localStorage.setItem('marketingos_content_inputs', JSON.stringify(contentInputs));
    this.state.contentInputs = contentInputs;

    const mount = document.getElementById('view-mount-point');
    this.showLoadingState(mount);

    setTimeout(() => {
      const result = ai.generateContentStudio(contentInputs);
      localStorage.setItem('marketingos_content_result', JSON.stringify(result));
      this.setState({ contentResult: result, contentIsEditing: false });
    }, 1200);
  }

  loadBrandToContent() {
    if (this.state.brandInputs.brandName) {
      this.setState({
        contentInputs: {
          productName: this.state.brandInputs.productName,
          channel: "Instagram"
        }
      });
    } else {
      alert('No active Brand Analysis found. Please fill in the Brand Analysis module first.');
    }
  }

  enableContentEditing() {
    this.setState({ contentIsEditing: true });
  }

  saveContentEdits() {
    const post = document.getElementById('edit-content-post').value;
    const tags = document.getElementById('edit-content-tags').value;
    const cta = document.getElementById('edit-content-cta').value;

    const updated = { post, tags, cta };
    localStorage.setItem('marketingos_content_result', JSON.stringify(updated));
    this.setState({ contentResult: updated, contentIsEditing: false });
  }

  regenerateContent() {
    const mount = document.getElementById('view-mount-point');
    this.showLoadingState(mount);

    setTimeout(() => {
      const result = ai.generateContentStudio(this.state.contentInputs);
      localStorage.setItem('marketingos_content_result', JSON.stringify(result));
      this.setState({ contentResult: result, contentIsEditing: false });
    }, 1000);
  }

  runBudgetPlanner(event) {
    event.preventDefault();
    const totalBudget = document.getElementById('budget-total').value;

    const budgetInputs = { totalBudget };
    localStorage.setItem('marketingos_budget_inputs', JSON.stringify(budgetInputs));
    this.state.budgetInputs = budgetInputs;

    const mount = document.getElementById('view-mount-point');
    this.showLoadingState(mount);

    setTimeout(() => {
      const result = ai.generateBudgetPlan(budgetInputs);
      localStorage.setItem('marketingos_budget_result', JSON.stringify(result));
      this.setState({ budgetResult: result });
    }, 1200);
  }

  saveBudgetReport() {
    if (!this.state.budgetResult) return;
    const report = {
      type: 'Budget Plan',
      brand: "$" + parseFloat(this.state.budgetInputs.totalBudget).toLocaleString(),
      timestamp: new Date().toLocaleString(),
      id: Date.now()
    };
    const history = [report, ...this.state.projectHistory];
    localStorage.setItem('marketingos_history', JSON.stringify(history));
    this.setState({ projectHistory: history });
    alert('Budget Plan saved to Project History!');
  }

  renderBudgetChart() {
    const ctx = document.getElementById('budget-chart');
    if (!ctx) return;

    const data = this.state.budgetResult.split;

    if (window.activeBudgetChart) {
      window.activeBudgetChart.destroy();
    }

    window.activeBudgetChart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Search Ads', 'Social Ads', 'Email Outreach', 'Content Creation'],
        datasets: [{
          data: [data.searchAds, data.socialAds, data.emailOutreach, data.contentCreation],
          backgroundColor: ['#2563eb', '#3b82f6', '#10b981', '#f59e0b'],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: this.state.theme === 'dark' ? '#d1d5db' : '#475569'
            }
          }
        }
      }
    });
  }

  // --- Milestone 5 Action Handlers ---

  downloadPerformanceTemplate() {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Date,Campaign Name,Platform,Campaign Objective,Impressions,Reach,Clicks,CTR,CPC,Spend,Leads,Conversions,Revenue\n"
      + "2026-05-01,Summer Launch,Meta Ads,Awareness,120000,95000,4200,3.5%,12,50000,340,70,280000\n"
      + "2026-05-02,Search Campaign,Google Ads,Leads,86000,73000,3800,4.4%,18,68000,520,120,460000\n";
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "performance_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  downloadReviewTemplate() {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Review ID,Customer Name,Product,Rating,Review,Date,Platform\n"
      + "1001,Rahul Sharma,Protein Shake,5,Amazing taste and quick delivery.,2026-05-01,Amazon\n"
      + "1002,Priya Patel,Protein Shake,2,Packaging was damaged.,2026-05-02,Flipkart\n";
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "reviews_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  handlePerformanceUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target.result;
        const result = ai.parsePerformanceCSV(text);
        
        localStorage.setItem('marketingos_perf_dashboard_result', JSON.stringify(result));
        this.setState({ perfDashboardResult: result, perfDashboardError: null });
      } catch (err) {
        this.setState({ perfDashboardError: err.message, perfDashboardResult: null });
      }
    };
    reader.readAsText(file);
  }

  handleReviewUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target.result;
        const result = ai.parseReviewCSV(text);
        
        localStorage.setItem('marketingos_review_result', JSON.stringify(result));
        this.setState({ reviewResult: result, reviewError: null });
      } catch (err) {
        this.setState({ reviewError: err.message, reviewResult: null });
      }
    };
    reader.readAsText(file);
  }

  renderPerformanceCharts() {
    const spendCtx = document.getElementById('perf-spend-chart');
    const revCtx = document.getElementById('perf-rev-chart');
    if (!spendCtx || !revCtx) return;

    const summary = this.state.perfDashboardResult;
    const platforms = Object.keys(summary.platformSpend);
    const spendData = platforms.map(p => summary.platformSpend[p]);
    const revData = platforms.map(p => summary.platformRevenue[p]);

    if (window.activePerfSpendChart) window.activePerfSpendChart.destroy();
    if (window.activePerfRevChart) window.activePerfRevChart.destroy();

    window.activePerfSpendChart = new Chart(spendCtx, {
      type: 'pie',
      data: {
        labels: platforms,
        datasets: [{
          data: spendData,
          backgroundColor: ['#2563eb', '#10b981', '#f59e0b', '#dc2626'],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } }
      }
    });

    window.activePerfRevChart = new Chart(revCtx, {
      type: 'bar',
      data: {
        labels: platforms,
        datasets: [{
          label: 'Revenue generated ($)',
          data: revData,
          backgroundColor: '#10b981',
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          y: {
            ticks: {
              color: this.state.theme === 'dark' ? '#d1d5db' : '#475569'
            }
          },
          x: {
            ticks: {
              color: this.state.theme === 'dark' ? '#d1d5db' : '#475569'
            }
          }
        }
      }
    });
  }

  renderReviewSentimentChart() {
    const ctx = document.getElementById('review-sentiment-chart');
    if (!ctx) return;

    const data = this.state.reviewResult.ratingDistribution;

    if (window.activeReviewChart) window.activeReviewChart.destroy();

    window.activeReviewChart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Positive (4-5★)', 'Neutral (3★)', 'Negative (1-2★)'],
        datasets: [{
          data: data,
          backgroundColor: ['#10b981', '#f59e0b', '#dc2626'],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: this.state.theme === 'dark' ? '#d1d5db' : '#475569'
            }
          }
        }
      }
    });
  }

  savePerfDashboard() {
    if (!this.state.perfDashboardResult) return;
    const report = {
      type: 'Marketing Dashboard',
      brand: "Platform: " + this.state.perfDashboardResult.summary.topPlatform,
      timestamp: new Date().toLocaleString(),
      id: Date.now()
    };
    const history = [report, ...this.state.projectHistory];
    localStorage.setItem('marketingos_history', JSON.stringify(history));
    this.setState({ projectHistory: history });
    alert('Marketing Performance summary saved to Project History!');
  }

  saveReviewReport() {
    if (!this.state.reviewResult) return;
    const report = {
      type: 'Customer Feedback Analysis',
      brand: "CSAT Score: " + this.state.reviewResult.stats.positivePercent + "%",
      timestamp: new Date().toLocaleString(),
      id: Date.now()
    };
    const history = [report, ...this.state.projectHistory];
    localStorage.setItem('marketingos_history', JSON.stringify(history));
    this.setState({ projectHistory: history });
    alert('Customer Feedback Analysis saved to Project History!');
  }

  compileExecutiveReport() {
    const repBrand = document.getElementById('rep-brand')?.checked;
    const repSwot = document.getElementById('rep-swot')?.checked;
    const repStp = document.getElementById('rep-stp')?.checked;
    const repCampaign = document.getElementById('rep-campaign')?.checked;
    const repReviews = document.getElementById('rep-reviews')?.checked;

    let html = `
      <div style="font-family: 'Inter', sans-serif; color: #0f172a; max-width: 800px; margin: 0 auto;">
        <div style="text-align: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 24px; margin-bottom: 32px;">
          <h1 style="font-size: 2.5rem; font-weight: 800; margin-bottom: 8px; color: #1e3a8a;">MarketingOS Executive Report</h1>
          <p style="color: #64748b; font-size: 1rem;">Compiled on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
          ${this.state.brandInputs?.brandName ? `<h2 style="font-size: 1.5rem; color: #3b82f6; margin-top: 12px;">Brand: ${this.state.brandInputs.brandName}</h2>` : ''}
        </div>
    `;

    let sectionsAdded = 0;

    if (repBrand) {
      sectionsAdded++;
      html += `<section style="margin-bottom: 40px;">
        <h2 style="font-size: 1.75rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 8px; color: #1e3a8a; margin-bottom: 16px;">1. Brand Strategy Framework</h2>`;
      if (this.state.brandResult) {
        html += `
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.brandResult.positioning)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.brandResult.personality)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.brandResult.voice)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.brandResult.usp)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.brandResult.valueProp)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.brandResult.summary)}</div>
        `;
      } else {
        html += `<p style="color: #dc2626; font-style: italic;">No Brand Strategy data generated. Please run the Brand Analysis module first.</p>`;
      }
      html += `</section>`;
    }

    if (repSwot) {
      sectionsAdded++;
      html += `<section style="margin-bottom: 40px;">
        <h2 style="font-size: 1.75rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 8px; color: #1e3a8a; margin-bottom: 16px;">${sectionsAdded}. SWOT Analysis</h2>`;
      if (this.state.swotResult) {
        html += `
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.swotResult.strengths)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.swotResult.weaknesses)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.swotResult.opportunities)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.swotResult.threats)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.swotResult.recommendations)}</div>
        `;
      } else {
        html += `<p style="color: #dc2626; font-style: italic;">No SWOT Analysis data generated. Please run the SWOT Analysis module first.</p>`;
      }
      html += `</section>`;
    }

    if (repStp) {
      sectionsAdded++;
      html += `<section style="margin-bottom: 40px;">
        <h2 style="font-size: 1.75rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 8px; color: #1e3a8a; margin-bottom: 16px;">${sectionsAdded}. STP Positioning</h2>`;
      if (this.state.stpResult) {
        html += `
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.stpResult.segmentation)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.stpResult.targeting)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.stpResult.positioning)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.stpResult.journey)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.stpResult.messaging)}</div>
        `;
      } else {
        html += `<p style="color: #dc2626; font-style: italic;">No STP Positioning data generated. Please run the STP Analysis module first.</p>`;
      }
      html += `</section>`;
    }

    if (repCampaign) {
      sectionsAdded++;
      html += `<section style="margin-bottom: 40px;">
        <h2 style="font-size: 1.75rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 8px; color: #1e3a8a; margin-bottom: 16px;">${sectionsAdded}. Campaign & Spend</h2>`;
      if (this.state.campaignResult) {
        html += `
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.campaignResult.goal)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.campaignResult.funnel)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.campaignResult.strategy)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.campaignResult.channels)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.campaignResult.weeklyPlan)}</div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.campaignResult.results)}</div>
        `;
      } else {
        html += `<p style="color: #dc2626; font-style: italic;">No Campaign data generated. Please run the Campaign Planner module first.</p>`;
      }
      html += `</section>`;
    }

    if (repReviews) {
      sectionsAdded++;
      html += `<section style="margin-bottom: 40px;">
        <h2 style="font-size: 1.75rem; border-bottom: 1px solid #cbd5e1; padding-bottom: 8px; color: #1e3a8a; margin-bottom: 16px;">${sectionsAdded}. Customer Sentiment & Reviews</h2>`;
      if (this.state.reviewResult) {
        html += `
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 16px; display: flex; gap: 24px; justify-content: space-around;">
            <div style="text-align: center;">
              <div style="font-size: 1.5rem; font-weight: 700; color: #1e3a8a;">${this.state.reviewResult.stats.averageRating} / 5★</div>
              <div style="font-size: 0.8rem; color: #64748b;">Average Rating</div>
            </div>
            <div style="text-align: center;">
              <div style="font-size: 1.5rem; font-weight: 700; color: #10b981;">${this.state.reviewResult.stats.positivePercent}%</div>
              <div style="font-size: 0.8rem; color: #64748b;">Positive Sentiment</div>
            </div>
            <div style="text-align: center;">
              <div style="font-size: 1.5rem; font-weight: 700; color: #64748b;">${this.state.reviewResult.stats.total}</div>
              <div style="font-size: 0.8rem; color: #64748b;">Total Reviews</div>
            </div>
          </div>
          <div style="margin-bottom: 16px;">${this.components.marked(this.state.reviewResult.themes)}</div>
        `;
      } else {
        html += `<p style="color: #dc2626; font-style: italic;">No Customer Review data uploaded. Please upload a reviews CSV in the Customer Reviews module first.</p>`;
      }
      html += `</section>`;
    }

    if (sectionsAdded === 0) {
      html += `<p style="text-align: center; color: #64748b; font-style: italic; margin-top: 40px;">No report sections selected. Please select at least one checkbox on the left panel.</p>`;
    }

    html += `</div>`;

    const target = document.getElementById('compiled-document-target');
    if (target) {
      target.innerHTML = html;
    }
  }

  exportReportToWord() {
    const target = document.getElementById('compiled-document-target');
    if (!target) return;
    
    const htmlContent = target.innerHTML;
    
    const documentHtml = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <title>MarketingOS Executive Report</title>
        <!--[if gte mso 9]>
        <xml>
          <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>100</w:Zoom>
          </w:WordDocument>
        </xml>
        <![endif]-->
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a; }
          h1 { color: #1e3a8a; }
          h2 { color: #1e3a8a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; }
          h3 { color: #1e3a8a; }
          table { width: 100%; border-collapse: collapse; margin: 16px 0; }
          th, td { border: 1px solid #cbd5e1; padding: 8px; text-align: left; }
          th { background-color: #f1f5f9; }
        </style>
      </head>
      <body>
        ${htmlContent}
      </body>
      </html>
    `;

    const blob = new Blob(['\ufeff' + documentHtml], {
      type: 'application/msword'
    });
    
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    const brandName = this.state.brandInputs?.brandName || 'Executive';
    link.download = `${brandName.toLowerCase().replace(/[^a-z0-9]/g, '_')}_marketing_report.doc`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  purgeLocalCache() {
    if (confirm('Are you sure you want to clear all marketing data, analysis results, and project history? This action cannot be undone.')) {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('marketingos_')) {
          keys.push(key);
        }
      }
      keys.forEach(key => localStorage.removeItem(key));
      
      this.state = {
        user: null,
        currentRoute: 'login',
        theme: 'light',
        sidebarOpen: false,
        brandInputs: {},
        brandResult: null,
        swotInputs: {},
        swotResult: null,
        stpInputs: {},
        stpResult: null,
        personaInputs: {},
        personaResult: [],
        activePersonaTab: 0,
        competitorInputs: {},
        competitorResult: null,
        campaignInputs: {},
        campaignResult: null,
        contentInputs: {},
        contentResult: null,
        contentIsEditing: false,
        budgetInputs: {},
        budgetResult: null,
        perfDashboardResult: null,
        perfDashboardError: null,
        reviewResult: null,
        reviewError: null,
        projectHistory: []
      };
      
      document.documentElement.setAttribute('data-theme', 'light');
      this.navigate('login');
    }
  }

  render() {
    const appEl = document.getElementById('app');
    if (!appEl) return;

    if (this.state.currentRoute === 'login') {
      appEl.innerHTML = this.components.LoginView.render();
      return;
    }

    appEl.innerHTML = `
      <div class="app-container">
        <!-- Sidebar Navigation -->
        <aside class="sidebar ${this.state.sidebarOpen ? 'open' : ''}" id="sidebar-nav">
          ${this.components.SidebarView.render(this.state.currentRoute)}
        </aside>
        
        <!-- Main Panel Content -->
        <div class="main-content">
          <header class="navbar">
            <div class="navbar-left">
              <button class="menu-toggle" onclick="window.app.toggleSidebar()">☰</button>
              <div style="font-weight:600; color:var(--text-secondary); text-transform:capitalize;">
                ${this.state.currentRoute.replace('-', ' ')}
              </div>
            </div>
            <div class="navbar-right" style="display:flex; align-items:center; gap:16px;">
              <span style="font-size:0.875rem; color:var(--text-secondary);">${this.state.user ? this.state.user.email : ''}</span>
              <div style="width:36px; height:36px; border-radius:50%; background-color:var(--primary); color:white; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:0.875rem;">
                ${this.state.user ? this.state.user.email[0].toUpperCase() : 'U'}
              </div>
            </div>
          </header>
          
          <main id="view-mount-point">
            <!-- Dynamic view insertion -->
            ${this.renderView()}
          </main>
        </div>
      </div>
    `;
  }

  renderView() {
    switch (this.state.currentRoute) {
      case 'dashboard':
        return this.components.DashboardView.render(this.state);
      case 'brand':
        return this.components.BrandView.render(this.state);
      case 'swot':
        return this.components.SwotView.render(this.state);
      case 'stp':
        return this.components.StpView.render(this.state);
      case 'persona':
        return this.components.PersonaView.render(this.state);
      case 'competitor':
        return this.components.CompetitorView.render(this.state);
      case 'campaign':
        return this.components.CampaignView.render(this.state);
      case 'content':
        return this.components.ContentStudioView.render(this.state);
      case 'budget':
        return this.components.BudgetPlannerView.render(this.state);
      case 'marketing-dashboard':
        return this.components.MarketingDashboardView.render(this.state);
      case 'review':
        return this.components.CustomerReviewView.render(this.state);
      case 'reports':
        return this.components.ReportGeneratorView.render(this.state);
      case 'settings':
        return this.components.SettingsView.render(this.state);
      default:
        return `
          <div class="view-container">
            <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); padding:40px; border-radius:var(--radius-lg); text-align:center;">
              <div style="font-size:3rem; margin-bottom:16px;">🛠️</div>
              <h2 style="font-size:1.5rem; font-weight:700; margin-bottom:8px;">Module Under Construction</h2>
              <p style="color:var(--text-secondary); max-width:480px; margin:0 auto 24px;">The "${this.state.currentRoute.replace('-', ' ')}" marketing analysis module is currently scheduled for the next roadmap stage.</p>
              <button class="btn btn-secondary" onclick="window.app.navigate('dashboard')">Return to Home</button>
            </div>
          </div>
        `;
    }
  }
}

// Global initialization
document.addEventListener('DOMContentLoaded', () => {
  window.app = new MarketingApp();
  window.app.init();
});
