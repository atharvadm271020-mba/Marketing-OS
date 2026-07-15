// Component Definitions for MarketingOS

export const HowToUseModal = {
  render() {
    return `
      <div class="modal-overlay" id="how-to-use-modal" onclick="event.target.id === 'how-to-use-modal' && this.remove()">
        <div class="modal-content">
          <div class="modal-header">
            <h3 class="modal-title">How to Use MarketingOS</h3>
            <button class="modal-close" onclick="document.getElementById('how-to-use-modal').remove()">&times;</button>
          </div>
          <div class="modal-body">
            <p class="mb-6">Welcome to your AI Marketing Operating System! Follow these steps to build your marketing strategy:</p>
            <div style="display:flex; flex-direction:column; gap:16px;">
              <div style="display:flex; gap:12px;">
                <div style="background-color:var(--primary-light); color:var(--primary); width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; flex-shrink:0;">1</div>
                <div>
                  <h4 style="font-weight:600; margin-bottom:4px;">Define Your Brand</h4>
                  <p style="font-size:0.875rem; color:var(--text-secondary);">Go to the <strong>Brand Analysis</strong> tab to enter your mission, vision, and products to establish your baseline positioning.</p>
                </div>
              </div>
              <div style="display:flex; gap:12px;">
                <div style="background-color:var(--primary-light); color:var(--primary); width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; flex-shrink:0;">2</div>
                <div>
                  <h4 style="font-weight:600; margin-bottom:4px;">Understand Your Target</h4>
                  <p style="font-size:0.875rem; color:var(--text-secondary);">Generate custom <strong>Customer Personas</strong> and run a <strong>Competitor Analysis</strong> to pinpoint market opportunities.</p>
                </div>
              </div>
              <div style="display:flex; gap:12px;">
                <div style="background-color:var(--primary-light); color:var(--primary); width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; flex-shrink:0;">3</div>
                <div>
                  <h4 style="font-weight:600; margin-bottom:4px;">Plan & Execute Campaigns</h4>
                  <p style="font-size:0.875rem; color:var(--text-secondary);">Use the <strong>Campaign Planner</strong> and <strong>Budget Planner</strong> to design marketing schedules and allocate spend.</p>
                </div>
              </div>
              <div style="display:flex; gap:12px;">
                <div style="background-color:var(--primary-light); color:var(--primary); width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-weight:bold; flex-shrink:0;">4</div>
                <div>
                  <h4 style="font-weight:600; margin-bottom:4px;">Create Content & Analytics</h4>
                  <p style="font-size:0.875rem; color:var(--text-secondary);">Create custom posts in the <strong>Content Studio</strong>, upload ad campaign metrics into the <strong>Marketing Dashboard</strong>, and compile final executive reports.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

export const LoginView = {
  render() {
    return `
      <div class="auth-wrapper">
        <div class="auth-card">
          <div class="auth-header">
            <div style="margin: 0 auto 16px; width: 48px; height: 48px; background: linear-gradient(135deg, var(--primary), #60a5fa); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; font-size: 1.5rem;">M</div>
            <h2 class="auth-title">Welcome to MarketingOS</h2>
            <p class="auth-subtitle">Your AI-Powered Marketing Operating System</p>
          </div>
          
          <div id="auth-error-message" style="display:none; background-color:#fef2f2; color:#b91c1c; padding:12px; border-radius:var(--radius-md); font-size:0.875rem; margin-bottom:16px; border:1px solid #fee2e2;"></div>
          
          <form id="login-form" onsubmit="window.app.handleLogin(event)">
            <div class="form-group">
              <div class="label-wrapper">
                <label class="form-label" for="login-email">Email Address</label>
                <span class="info-icon">i
                  <span class="info-tooltip">Enter your registered business or university email address. E.g., user@domain.com</span>
                </span>
              </div>
              <input class="form-input" type="email" id="login-email" placeholder="name@company.com" required>
            </div>
            
            <div class="form-group">
              <div class="label-wrapper">
                <label class="form-label" for="login-password">Password</label>
                <span class="info-icon">i
                  <span class="info-tooltip">Password must be at least 6 characters long.</span>
                </span>
              </div>
              <input class="form-input" type="password" id="login-password" placeholder="••••••••" required>
            </div>
            
            <button type="submit" class="btn btn-primary btn-block">Sign In</button>
          </form>
          
          <div style="display: flex; align-items: center; margin: 20px 0; color: var(--text-muted); font-size: 0.85rem;">
            <div style="flex:1; height:1px; background-color:var(--border-color);"></div>
            <span style="padding: 0 10px;">or continue with</span>
            <div style="flex:1; height:1px; background-color:var(--border-color);"></div>
          </div>
          
          <button class="btn btn-secondary btn-block" onclick="window.app.handleGoogleLogin()">
            <svg style="width:18px; height:18px; margin-right:8px;" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69a5.74 5.74 0 0 1-2.48 3.77v3.13h4.01c2.34-2.16 3.68-5.32 3.68-8.75z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-4.01-3.13c-1.11.75-2.53 1.19-3.92 1.19-3.02 0-5.58-2.04-6.5-4.78H1.31v3.23A11.996 11.996 0 0 0 12 24z"/>
              <path fill="#FBBC05" d="M5.5 14.38A7.16 7.16 0 0 1 5 12c0-.82.14-1.62.4-2.38V6.39H1.31A11.996 11.996 0 0 0 0 12c0 2.27.63 4.4 1.31 5.61l4.19-3.23z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.68 1.31 6.39l4.19 3.23c.92-2.74 3.48-4.78 6.5-4.78z"/>
            </svg>
            Google Login
          </button>
        </div>
      </div>
    `;
  }
};

export const DashboardView = {
  render(state) {
    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">Hello, ${state.user ? state.user.email.split('@')[0] : 'Marketer'}</h1>
            <p style="color:var(--text-secondary);">Here is the current health of your brand and campaigns.</p>
          </div>
          <button class="btn btn-primary" onclick="document.body.insertAdjacentHTML('beforeend', window.app.components.HowToUseModal.render())">
            Quick Tutorial
          </button>
        </div>
        
        <div class="dashboard-grid">
          <div class="stat-card">
            <div class="stat-title">Marketing Health Score</div>
            <div class="stat-value">84/100</div>
            <div style="margin-top:12px; height:6px; background-color:var(--bg-tertiary); border-radius:3px; overflow:hidden;">
              <div style="width:84%; height:100%; background-color:#10b981; border-radius:3px;"></div>
            </div>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:8px;">Excellent positioning across active channels</p>
          </div>
          
          <div class="stat-card">
            <div class="stat-title">Active Projects</div>
            <div class="stat-value">${state.projectHistory.length}</div>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:8px;">Analyzed frameworks saved in workspace</p>
          </div>
          
          <div class="stat-card">
            <div class="stat-title">AI Recommendations</div>
            <div class="stat-value">5</div>
            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:8px;">Pending optimization strategies</p>
          </div>
        </div>
        
        <div style="margin-top:40px; display:grid; grid-template-columns: 2fr 1fr; gap:24px;">
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); padding:24px; border-radius:var(--radius-lg);">
            <h3 style="font-size:1.15rem; font-weight:700; margin-bottom:16px;">Recent Brand Reports</h3>
            <div style="display:flex; flex-direction:column; gap:12px;">
              ${state.projectHistory.length > 0 ? state.projectHistory.slice(0, 3).map(h => `
                <div style="padding:12px; border:1px solid var(--border-color); border-radius:var(--radius-md); display:flex; justify-content:space-between; align-items:center;">
                  <div>
                    <h4 style="font-weight:600; font-size:0.95rem;">${h.brand}</h4>
                    <span style="font-size:0.75rem; color:var(--text-muted);">${h.timestamp}</span>
                  </div>
                  <span style="font-size:0.75rem; background-color:var(--primary-light); color:var(--primary); padding:4px 8px; border-radius:4px; font-weight:600;">${h.type}</span>
                </div>
              `).join('') : `
                <p style="color:var(--text-secondary); font-size:0.9rem;">No reports saved yet. Try running an STP or Brand Analysis.</p>
              `}
            </div>
          </div>
          
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); padding:24px; border-radius:var(--radius-lg);">
            <h3 style="font-size:1.15rem; font-weight:700; margin-bottom:16px;">AI Recommendations</h3>
            <div style="font-size:0.9rem; color:var(--text-secondary); line-height:1.6;">
              <div style="margin-bottom:12px; padding-bottom:12px; border-bottom:1px solid var(--border-color);">
                <strong style="color:var(--text-primary); display:block; margin-bottom:4px;">🎯 Re-align Segment Target</strong>
                Adjust targeting metrics based on demographic insights from customer review distributions.
              </div>
              <div>
                <strong style="color:var(--text-primary); display:block; margin-bottom:4px;">💡 Allocate Budget</strong>
                Review total ROI using the Budget Planner and adjust PPC bidding parameters.
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

export const SidebarView = {
  render(currentRoute) {
    const menuItems = [
      { id: 'dashboard', name: 'Home', icon: '🏠' },
      { id: 'brand', name: 'Brand Analysis', icon: '🏷️' },
      { id: 'persona', name: 'Customer Personas', icon: '👥' },
      { id: 'competitor', name: 'Competitor Analysis', icon: '⚔️' },
      { id: 'campaign', name: 'Campaign Planner', icon: '📅' },
      { id: 'content', name: 'Content Studio', icon: '✍️' },
      { id: 'budget', name: 'Budget Planner', icon: '💵' },
      { id: 'marketing-dashboard', name: 'Marketing Dashboard', icon: '📊' },
      { id: 'review', name: 'Customer Reviews', icon: '⭐' },
      { id: 'swot', name: 'SWOT Analysis', icon: '📈' },
      { id: 'stp', name: 'STP Analysis', icon: '🎯' },
      { id: 'reports', name: 'Report Generator', icon: '📁' },
      { id: 'settings', name: 'Settings', icon: '⚙️' }
    ];

    return `
      <div class="sidebar-header">
        <div class="sidebar-logo">M</div>
        <span class="sidebar-brand-name">MarketingOS</span>
      </div>
      <div class="sidebar-menu">
        ${menuItems.map(item => `
          <div class="sidebar-item ${currentRoute === item.id ? 'active' : ''}" onclick="window.app.navigate('${item.id}')">
            <span>${item.icon}</span>
            <span>${item.name}</span>
          </div>
        `).join('')}
      </div>
      <div class="sidebar-footer">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.toggleTheme()">🌓 Theme</button>
          <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem; background-color:#fee2e2; color:#dc2626;" onclick="window.app.logout()">Logout</button>
        </div>
        <div style="font-size:0.75rem; color:var(--text-muted); text-align:center;">v1.0.0 Stable</div>
      </div>
    `;
  }
};

// --- Milestone 2 Views ---

export const BrandView = {
  render(state) {
    const inputs = state.brandInputs || {};
    const result = state.brandResult;

    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">Brand Analysis</h1>
            <p style="color:var(--text-secondary);">Define your brand identity, mission, value, and positioning.</p>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1.2fr; gap:32px; align-items:start;">
          <!-- Form Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; box-shadow:var(--shadow-sm);">
            <form onsubmit="window.app.runBrandAnalysis(event)">
              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="brand-name">Brand Name</label>
                  <span class="info-icon">i
                    <span class="info-tooltip">E.g., Apple, Tesla, Nike.</span>
                  </span>
                </div>
                <input class="form-input" type="text" id="brand-name" value="${inputs.brandName || ''}" placeholder="E.g., Nike" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="brand-industry">Industry</label>
                  <span class="info-icon">i
                    <span class="info-tooltip">E.g., Apparel & Footwear.</span>
                  </span>
                </div>
                <input class="form-input" type="text" id="brand-industry" value="${inputs.industry || ''}" placeholder="E.g., Footwear" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="brand-product">Primary Product / Service</label>
                  <span class="info-icon">i
                    <span class="info-tooltip">The key offering you are marketing.</span>
                  </span>
                </div>
                <input class="form-input" type="text" id="brand-product" value="${inputs.productName || ''}" placeholder="E.g., Running Shoes" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="brand-audience">Target Audience</label>
                  <span class="info-icon">i
                    <span class="info-tooltip">Detail your primary demographic.</span>
                  </span>
                </div>
                <input class="form-input" type="text" id="brand-audience" value="${inputs.targetAudience || ''}" placeholder="E.g., Athletes and active adults" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="brand-mission">Mission Statement</label>
                  <span class="info-icon">i
                    <span class="info-tooltip">Why your brand exists.</span>
                  </span>
                </div>
                <input class="form-input" type="text" id="brand-mission" value="${inputs.mission || ''}" placeholder="E.g., To bring inspiration and innovation to athletes" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="brand-vision">Vision Statement</label>
                  <span class="info-icon">i
                    <span class="info-tooltip">Where you see the brand in the future.</span>
                  </span>
                </div>
                <input class="form-input" type="text" id="brand-vision" value="${inputs.vision || ''}" placeholder="E.g., To remain the global leader in sportswear" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="brand-usp">Unique Selling Proposition (USP)</label>
                  <span class="info-icon">i
                    <span class="info-tooltip">What makes your product different from competitors.</span>
                  </span>
                </div>
                <input class="form-input" type="text" id="brand-usp" value="${inputs.usp || ''}" placeholder="E.g., High-tech cushioning designed by orthopedic podiatrists" required>
              </div>

              <button type="submit" class="btn btn-primary btn-block">Generate Identity</button>
            </form>
          </div>

          <!-- Result Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; min-height:400px; box-shadow:var(--shadow-sm);">
            ${result ? `
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
                <h3 style="font-weight:700;">AI Branding Report</h3>
                <div>
                  <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.editBrandReport()">Edit</button>
                  <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.saveBrandReport()">Save Project</button>
                </div>
              </div>
              <div style="font-size:0.925rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:20px;" id="brand-output-content">
                <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md); border-left:4px solid var(--primary);">
                  ${marked(result.positioning)}
                </div>
                <div>${marked(result.personality)}</div>
                <div>${marked(result.voice)}</div>
                <div>${marked(result.usp)}</div>
                <div>${marked(result.valueProp)}</div>
                <div style="background-color:var(--bg-tertiary); padding:16px; border-radius:var(--radius-md);">
                  ${marked(result.summary)}
                </div>
              </div>
            ` : `
              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:350px; text-align:center; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:16px;">🏷️</div>
                <p>Fill out the form and click "Generate Identity" to analyze your brand using frameworks.</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }
};

export const SwotView = {
  render(state) {
    const inputs = state.swotInputs || {};
    const result = state.swotResult;

    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">SWOT Analysis</h1>
            <p style="color:var(--text-secondary);">Evaluate internal strengths/weaknesses and external opportunities/threats.
              <span class="info-icon">i
                <span class="info-tooltip">SWOT Analysis: A matrix tool to map Strengths, Weaknesses (internal), and Opportunities, Threats (external).</span>
              </span>
            </p>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1.2fr; gap:32px; align-items:start;">
          <!-- Form Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; box-shadow:var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <h3 style="font-weight:600; font-size:1.05rem;">Project details</h3>
              <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.75rem;" onclick="window.app.loadBrandToSWOT()">Pull from Brand Analysis</button>
            </div>
            <form onsubmit="window.app.runSWOTAnalysis(event)">
              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="swot-brand-name">Brand Name</label>
                </div>
                <input class="form-input" type="text" id="swot-brand-name" value="${inputs.brandName || ''}" placeholder="E.g., Tesla" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="swot-product-name">Key Product/Service</label>
                </div>
                <input class="form-input" type="text" id="swot-product-name" value="${inputs.productName || ''}" placeholder="E.g., Electric Vehicles" required>
              </div>

              <button type="submit" class="btn btn-primary btn-block">Generate SWOT Matrix</button>
            </form>
          </div>

          <!-- Result Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; min-height:400px; box-shadow:var(--shadow-sm);">
            ${result ? `
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
                <h3 style="font-weight:700;">AI SWOT Report</h3>
                <div>
                  <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.saveSwotReport()">Save Project</button>
                </div>
              </div>
              <div style="font-size:0.925rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:20px;">
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
                  <div style="background-color:#eff6ff; padding:16px; border-radius:var(--radius-md); border-left:4px solid #3b82f6;">
                    ${marked(result.strengths)}
                  </div>
                  <div style="background-color:#fef2f2; padding:16px; border-radius:var(--radius-md); border-left:4px solid #ef4444;">
                    ${marked(result.weaknesses)}
                  </div>
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
                  <div style="background-color:#ecfdf5; padding:16px; border-radius:var(--radius-md); border-left:4px solid #10b981;">
                    ${marked(result.opportunities)}
                  </div>
                  <div style="background-color:#fffbeb; padding:16px; border-radius:var(--radius-md); border-left:4px solid #f59e0b;">
                    ${marked(result.threats)}
                  </div>
                </div>
                <div style="background-color:var(--bg-tertiary); padding:16px; border-radius:var(--radius-md);">
                  ${marked(result.recommendations)}
                </div>
              </div>
            ` : `
              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:350px; text-align:center; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:16px;">📈</div>
                <p>Provide project info and generate to calculate Strengths, Weaknesses, Opportunities, and Threats.</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }
};

export const StpView = {
  render(state) {
    const inputs = state.stpInputs || {};
    const result = state.stpResult;

    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">STP Analysis</h1>
            <p style="color:var(--text-secondary);">Divide the market, target key audiences, and design a strong positioning framework.
              <span class="info-icon">i
                <span class="info-tooltip">STP: Segmentation (grouping customers), Targeting (selecting groups), Positioning (marketing messaging).</span>
              </span>
            </p>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1.2fr; gap:32px; align-items:start;">
          <!-- Form Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; box-shadow:var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <h3 style="font-weight:600; font-size:1.05rem;">Project details</h3>
              <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.75rem;" onclick="window.app.loadBrandToSTP()">Pull from Brand Analysis</button>
            </div>
            <form onsubmit="window.app.runSTPAnalysis(event)">
              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="stp-brand-name">Brand Name</label>
                </div>
                <input class="form-input" type="text" id="stp-brand-name" value="${inputs.brandName || ''}" placeholder="E.g., Swiggy" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="stp-audience">Target Audience Description</label>
                </div>
                <input class="form-input" type="text" id="stp-audience" value="${inputs.targetAudience || ''}" placeholder="E.g., Working professionals with no cooking time" required>
              </div>

              <button type="submit" class="btn btn-primary btn-block">Generate STP Framework</button>
            </form>
          </div>

          <!-- Result Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; min-height:400px; box-shadow:var(--shadow-sm);">
            ${result ? `
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
                <h3 style="font-weight:700;">AI STP Strategy</h3>
                <div>
                  <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.saveStpReport()">Save Project</button>
                </div>
              </div>
              <div style="font-size:0.925rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:20px;">
                <div>${marked(result.segmentation)}</div>
                <div>${marked(result.targeting)}</div>
                <div>${marked(result.positioning)}</div>
                
                <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md); border:1px solid var(--border-color);">
                  <h4 style="font-weight:600; margin-bottom:12px;">Buyer Funnel (AARRR Framework)</h4>
                  <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:16px;">Visualizing structural customer steps during acquisition.</p>
                  ${marked(result.journey)}
                </div>

                <div>${marked(result.messaging)}</div>
              </div>
            ` : `
              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:350px; text-align:center; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:16px;">🎯</div>
                <p>Configure project segment values and generate targeting insights.</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }
};

// --- Milestone 3 Views ---

export const PersonaView = {
  render(state) {
    const inputs = state.personaInputs || {};
    const personas = state.personaResult || [];
    const activeTab = state.activePersonaTab !== undefined ? state.activePersonaTab : 0;

    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">Customer Personas</h1>
            <p style="color:var(--text-secondary);">Generate distinct, targetable client personas for your products.</p>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1.5fr; gap:32px; align-items:start;">
          <!-- Form Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; box-shadow:var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <h3 style="font-weight:600; font-size:1.05rem;">Project details</h3>
              <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.75rem;" onclick="window.app.loadBrandToPersona()">Pull from Brand Analysis</button>
            </div>
            <form onsubmit="window.app.runPersonaGenerator(event)">
              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="persona-industry">Industry</label>
                </div>
                <input class="form-input" type="text" id="persona-industry" value="${inputs.industry || ''}" placeholder="E.g., SaaS, E-commerce" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="persona-age">Target Age Group</label>
                  <span class="info-icon">i
                    <span class="info-tooltip">Select the main generational cohort you are trying to market to.</span>
                  </span>
                </div>
                <select class="form-input" id="persona-age" style="-webkit-appearance:none; padding-right:30px;">
                  <option value="Gen Z" ${inputs.ageGroup === 'Gen Z' ? 'selected' : ''}>Gen Z (Ages 10-25)</option>
                  <option value="Millennials" ${inputs.ageGroup === 'Millennials' || !inputs.ageGroup ? 'selected' : ''}>Millennials (Ages 26-41)</option>
                  <option value="Gen X" ${inputs.ageGroup === 'Gen X' ? 'selected' : ''}>Gen X (Ages 42-57)</option>
                  <option value="Seniors" ${inputs.ageGroup === 'Seniors' ? 'selected' : ''}>Seniors (Ages 58+)</option>
                </select>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="persona-location">Geographic Location</label>
                </div>
                <input class="form-input" type="text" id="persona-location" value="${inputs.location || ''}" placeholder="E.g., New York, India, Remote" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="persona-product">Product / Offering</label>
                </div>
                <input class="form-input" type="text" id="persona-product" value="${inputs.productName || ''}" placeholder="E.g., Project Management App" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="persona-price">Product Price Point</label>
                  <span class="info-icon">i
                    <span class="info-tooltip">Expected pricing model (e.g. Free, $29/mo, $500). High-ticket items alter buying psychology.</span>
                  </span>
                </div>
                <input class="form-input" type="text" id="persona-price" value="${inputs.price || ''}" placeholder="E.g., $19/month" required>
              </div>

              <button type="submit" class="btn btn-primary btn-block">Generate 3 Personas</button>
            </form>
          </div>

          <!-- Result Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; min-height:400px; box-shadow:var(--shadow-sm);">
            ${personas.length > 0 ? `
              <!-- Tabs -->
              <div style="display:flex; gap:8px; border-bottom:1px solid var(--border-color); padding-bottom:12px; margin-bottom:20px;">
                ${personas.map((p, idx) => `
                  <button class="btn ${activeTab === idx ? 'btn-primary' : 'btn-secondary'}" style="padding:6px 12px; font-size:0.85rem;" onclick="window.app.setActivePersonaTab(${idx})">
                    ${p.name.split(',')[0]}
                  </button>
                `).join('')}
              </div>

              <div style="font-size:0.925rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:20px;">
                <div>
                  <h3 style="font-size:1.35rem; font-weight:800; color:var(--text-primary);">${personas[activeTab].name}</h3>
                  <p style="font-style:italic; margin-top:4px;">"${personas[activeTab].tagline}"</p>
                </div>

                <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
                  <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md);">
                    <h4 style="font-weight:700; margin-bottom:8px; color:var(--text-primary);">Demographics</h4>
                    ${marked(personas[activeTab].demographics)}
                  </div>
                  <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md);">
                    <h4 style="font-weight:700; margin-bottom:8px; color:var(--text-primary);">Psychographics</h4>
                    ${marked(personas[activeTab].psychographics)}
                  </div>
                </div>

                <div>
                  <h4 style="font-weight:700; color:var(--text-primary);">Goals & Objectives</h4>
                  ${marked(personas[activeTab].goals)}
                </div>

                <div>
                  <h4 style="font-weight:700; color:var(--text-primary);">Pain Points & Objections</h4>
                  ${marked(personas[activeTab].painPoints)}
                </div>

                <div>
                  <h4 style="font-weight:700; color:var(--text-primary);">Preferred Platforms</h4>
                  <p>${personas[activeTab].platforms}</p>
                </div>

                <div style="background-color:var(--primary-light); color:var(--primary); padding:16px; border-radius:var(--radius-md); border-left:4px solid var(--primary);">
                  <h4 style="font-weight:700; margin-bottom:4px;">Recommended Marketing Message</h4>
                  <p style="font-weight:600;">${personas[activeTab].message}</p>
                </div>
              </div>
            ` : `
              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:350px; text-align:center; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:16px;">👥</div>
                <p>Provide project segmentation inputs to generate detailed marketing buyer personas.</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }
};

export const CompetitorView = {
  render(state) {
    const inputs = state.competitorInputs || {};
    const result = state.competitorResult;

    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">Competitor Analysis</h1>
            <p style="color:var(--text-secondary);">Analyze rival brands to spot gaps and direct messaging opportunities.</p>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1.5fr; gap:32px; align-items:start;">
          <!-- Form Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; box-shadow:var(--shadow-sm);">
            <form onsubmit="window.app.runCompetitorAnalysis(event)">
              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="competitor-list">Competitor Brands</label>
                  <span class="info-icon">i
                    <span class="info-tooltip">Enter competitor brand names separated by commas. (e.g. Adidas, Puma, Reebok)</span>
                  </span>
                </div>
                <input class="form-input" type="text" id="competitor-list" value="${inputs.competitors || ''}" placeholder="E.g., Adidas, Puma, Reebok" required>
              </div>

              <button type="submit" class="btn btn-primary btn-block">Generate Rivalry Report</button>
            </form>
          </div>

          <!-- Result Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; min-height:400px; box-shadow:var(--shadow-sm);">
            ${result ? `
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
                <h3 style="font-weight:700;">AI Competitor Mapping</h3>
                <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.saveCompetitorReport()">Save Project</button>
              </div>
              <div style="font-size:0.925rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:20px;">
                <div>${marked(result.comparisonTable)}</div>
                <div>${marked(result.details)}</div>
                <div style="background-color:#fffbeb; padding:16px; border-radius:var(--radius-md); border-left:4px solid #f59e0b;">
                  ${marked(result.gapAnalysis)}
                </div>
                <div style="background-color:var(--bg-tertiary); padding:16px; border-radius:var(--radius-md);">
                  ${marked(result.recommendations)}
                </div>
              </div>
            ` : `
              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:350px; text-align:center; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:16px;">⚔️</div>
                <p>Input competitor names to compile market positioning matrixes.</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }
};

// --- Milestone 4 Views ---

export const CampaignView = {
  render(state) {
    const inputs = state.campaignInputs || {};
    const result = state.campaignResult;

    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">Campaign Planner</h1>
            <p style="color:var(--text-secondary);">Plan campaign objectives, channels, tasks, and budgets.</p>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1.5fr; gap:32px; align-items:start;">
          <!-- Form Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; box-shadow:var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <h3 style="font-weight:600; font-size:1.05rem;">Campaign parameters</h3>
              <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.75rem;" onclick="window.app.loadBrandToCampaign()">Pull from Brand Analysis</button>
            </div>
            <form onsubmit="window.app.runCampaignPlanner(event)">
              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="campaign-objective">Campaign Objective</label>
                </div>
                <input class="form-input" type="text" id="campaign-objective" value="${inputs.objective || ''}" placeholder="E.g., Product Launch, Lead Gen" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="campaign-budget">Campaign Budget ($)</label>
                  <span class="info-icon">i
                    <span class="info-tooltip">Total ad spend. Low budget ($ < 5,000) restricts expensive tactics like broad video campaigns.</span>
                  </span>
                </div>
                <input class="form-input" type="number" id="campaign-budget" value="${inputs.budget || ''}" placeholder="E.g., 5000" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="campaign-duration">Duration</label>
                </div>
                <input class="form-input" type="text" id="campaign-duration" value="${inputs.duration || ''}" placeholder="E.g., 4 weeks" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="campaign-location">Geographic Location</label>
                </div>
                <input class="form-input" type="text" id="campaign-location" value="${inputs.location || ''}" placeholder="E.g., New York, Nationwide" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="campaign-platform">Primary Target Platform</label>
                </div>
                <input class="form-input" type="text" id="campaign-platform" value="${inputs.platform || ''}" placeholder="E.g., Meta Ads, Google Ads" required>
              </div>

              <button type="submit" class="btn btn-primary btn-block">Generate Campaign Roadmap</button>
            </form>
          </div>

          <!-- Result Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; min-height:400px; box-shadow:var(--shadow-sm);">
            ${result ? `
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
                <h3 style="font-weight:700;">AI Campaign Roadmap</h3>
                <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.saveCampaignReport()">Save Project</button>
              </div>
              <div style="font-size:0.925rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:20px;">
                <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md);">
                  ${marked(result.goal)}
                </div>
                <div>${marked(result.funnel)}</div>
                <div style="border-top:1px solid var(--border-color); padding-top:16px;">
                  ${marked(result.strategy)}
                </div>
                <div style="background-color:var(--bg-tertiary); padding:16px; border-radius:var(--radius-md);">
                  ${marked(result.channels)}
                </div>
                <div>${marked(result.weeklyPlan)}</div>
                <div style="background-color:var(--primary-light); color:var(--primary); padding:16px; border-radius:var(--radius-md); border-left:4px solid var(--primary);">
                  ${marked(result.results)}
                </div>
              </div>
            ` : `
              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:350px; text-align:center; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:16px;">📅</div>
                <p>Configure campaign parameters to generate detailed schedule and ROI estimates.</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }
};

export const ContentStudioView = {
  render(state) {
    const inputs = state.contentInputs || {};
    const result = state.contentResult;
    const isEditing = state.contentIsEditing;

    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">Content Studio</h1>
            <p style="color:var(--text-secondary);">Generate platform-specific copywriting and tags.</p>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1.5fr; gap:32px; align-items:start;">
          <!-- Form Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; box-shadow:var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <h3 style="font-weight:600; font-size:1.05rem;">Creative Brief</h3>
              <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.75rem;" onclick="window.app.loadBrandToContent()">Pull from Brand Analysis</button>
            </div>
            <form onsubmit="window.app.runContentGenerator(event)">
              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="content-product">Product / Offer Name</label>
                </div>
                <input class="form-input" type="text" id="content-product" value="${inputs.productName || ''}" placeholder="E.g., Productivity SaaS" required>
              </div>

              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="content-channel">Target Social Platform</label>
                </div>
                <select class="form-input" id="content-channel" style="-webkit-appearance:none;">
                  <option value="Instagram" ${inputs.channel === 'Instagram' ? 'selected' : ''}>Instagram Post</option>
                  <option value="LinkedIn" ${inputs.channel === 'LinkedIn' ? 'selected' : ''}>LinkedIn Post</option>
                  <option value="Google Ads" ${inputs.channel === 'Google Ads' ? 'selected' : ''}>Google Ads Headline/Description</option>
                </select>
              </div>

              <button type="submit" class="btn btn-primary btn-block">Generate Draft Content</button>
            </form>
          </div>

          <!-- Result Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; min-height:400px; box-shadow:var(--shadow-sm);">
            ${result ? `
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
                <h3 style="font-weight:700;">AI Content Draft</h3>
                <div style="display:flex; gap:8px;">
                  ${isEditing ? `
                    <button class="btn btn-primary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.saveContentEdits()">Save Edits</button>
                  ` : `
                    <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.enableContentEditing()">Edit Post</button>
                  `}
                  <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.regenerateContent()">Regenerate</button>
                </div>
              </div>
              <div style="font-size:0.925rem; color:var(--text-secondary); display:flex; flex-direction:column; gap:20px;">
                ${isEditing ? `
                  <textarea id="edit-content-post" class="form-input" style="height:120px; font-family:inherit;">${result.post}</textarea>
                  <textarea id="edit-content-tags" class="form-input" style="height:60px; font-family:inherit;">${result.tags}</textarea>
                  <input id="edit-content-cta" class="form-input" type="text" value="${result.cta}">
                ` : `
                  <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md); border-left:4px solid var(--primary); white-space:pre-wrap;">
                    ${result.post}
                  </div>
                  <div>
                    <h4 style="font-weight:600; color:var(--text-primary); margin-bottom:4px;">Hashtags / Keywords</h4>
                    <p style="font-family:monospace; font-size:0.85rem; color:var(--text-muted);">${result.tags}</p>
                  </div>
                  <div>
                    <h4 style="font-weight:600; color:var(--text-primary); margin-bottom:4px;">Primary CTA</h4>
                    <span style="background-color:var(--bg-tertiary); padding:4px 8px; border-radius:4px; font-size:0.85rem; font-weight:600;">${result.cta}</span>
                  </div>
                `}
              </div>
            ` : `
              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:350px; text-align:center; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:16px;">✍️</div>
                <p>Fill brief information to draft copy templates.</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }
};

export const BudgetPlannerView = {
  render(state) {
    const inputs = state.budgetInputs || {};
    const result = state.budgetResult;

    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">Budget Planner</h1>
            <p style="color:var(--text-secondary);">Allocate total budgets dynamically to maximize conversion metrics.</p>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1.5fr; gap:32px; align-items:start;">
          <!-- Form Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; box-shadow:var(--shadow-sm);">
            <form onsubmit="window.app.runBudgetPlanner(event)">
              <div class="form-group">
                <div class="label-wrapper">
                  <label class="form-label" for="budget-total">Total Budget ($)</label>
                  <span class="info-icon">i
                    <span class="info-tooltip">Specify your full campaign spend limit to compute marketing KPIs.</span>
                  </span>
                </div>
                <input class="form-input" type="number" id="budget-total" value="${inputs.totalBudget || ''}" placeholder="E.g., 20000" required>
              </div>

              <button type="submit" class="btn btn-primary btn-block">Optimize Allocations</button>
            </form>
          </div>

          <!-- Result Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; min-height:400px; box-shadow:var(--shadow-sm);">
            ${result ? `
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
                <h3 style="font-weight:700;">AI Budget Projections</h3>
                <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.saveBudgetReport()">Save Project</button>
              </div>
              
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:24px;">
                <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md); text-align:center;">
                  <span style="font-size:0.8rem; color:var(--text-muted); text-transform:uppercase;">Expected Leads</span>
                  <div style="font-size:1.5rem; font-weight:800; color:var(--text-primary);">${result.metrics.leads}</div>
                </div>
                <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md); text-align:center;">
                  <span style="font-size:0.8rem; color:var(--text-muted); text-transform:uppercase;">Estimated CAC</span>
                  <div style="font-size:1.5rem; font-weight:800; color:var(--text-primary);">$${result.metrics.cac}</div>
                </div>
                <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md); text-align:center;">
                  <span style="font-size:0.8rem; color:var(--text-muted); text-transform:uppercase;">Expected Revenue</span>
                  <div style="font-size:1.5rem; font-weight:800; color:var(--text-primary);">$${result.metrics.revenue}</div>
                </div>
                <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md); text-align:center;">
                  <span style="font-size:0.8rem; color:var(--text-muted); text-transform:uppercase;">Estimated ROI</span>
                  <div style="font-size:1.5rem; font-weight:800; color:#10b981;">${result.metrics.roi}%</div>
                </div>
              </div>

              <!-- Graphs Container -->
              <div>
                <h4 style="font-weight:600; margin-bottom:12px; color:var(--text-primary);">Budget Split Visualization</h4>
                <div style="max-height:220px; display:flex; justify-content:center;">
                  <canvas id="budget-chart" style="max-width:320px;"></canvas>
                </div>
              </div>
            ` : `
              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:350px; text-align:center; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:16px;">💵</div>
                <p>Configure total investment budget to preview target projections.</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }
};

// --- Milestone 5 Views ---

export const MarketingDashboardView = {
  render(state) {
    const result = state.perfDashboardResult;
    const uploadError = state.perfDashboardError;

    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">Marketing Performance Dashboard</h1>
            <p style="color:var(--text-secondary);">Upload ad campaign CSV spreadsheets to generate analytics dashboards.
              <span class="info-icon">i
                <span class="info-tooltip">CTR: Click-Through Rate. ROAS: Return on Ad Spend. CPC: Cost per Click. CAC: Customer Acquisition Cost.</span>
              </span>
            </p>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 2fr; gap:32px; align-items:start;">
          <!-- Controls Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; box-shadow:var(--shadow-sm);">
            <div class="mb-6">
              <h3 style="font-weight:600; font-size:1.05rem; margin-bottom:8px;">1. Download Template</h3>
              <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:12px;">Get a correctly structured CSV template before uploading data.</p>
              <button class="btn btn-secondary btn-block" onclick="window.app.downloadPerformanceTemplate()">📥 Download template.csv</button>
            </div>

            <div style="border-top:1px solid var(--border-color); padding-top:20px;">
              <h3 style="font-weight:600; font-size:1.05rem; margin-bottom:8px;">2. Upload Spreadsheets</h3>
              <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:12px;">Select your populated CSV metrics file.</p>
              
              <input type="file" id="perf-csv-file" accept=".csv" style="display:none;" onchange="window.app.handlePerformanceUpload(event)">
              <button class="btn btn-primary btn-block" onclick="document.getElementById('perf-csv-file').click()">📤 Upload filled CSV</button>
            </div>

            ${uploadError ? `
              <div style="margin-top:16px; background-color:#fef2f2; color:#b91c1c; border:1px solid #fee2e2; padding:12px; border-radius:var(--radius-md); font-size:0.8rem; line-height:1.4;">
                <strong>Upload validation error:</strong><br>${uploadError}
              </div>
            ` : ''}
          </div>

          <!-- Data Dashboard Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; min-height:400px; box-shadow:var(--shadow-sm);">
            ${result ? `
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
                <h3 style="font-weight:700;">Executive Performance Summary</h3>
                <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.savePerfDashboard()">Save Project</button>
              </div>

              <!-- KPI Metrics -->
              <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:12px; margin-bottom:24px;">
                <div style="background-color:var(--bg-primary); padding:12px; border-radius:var(--radius-md); text-align:center;">
                  <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase;">Total Spend</span>
                  <div style="font-size:1.25rem; font-weight:800;">$${result.summary.spend.toLocaleString()}</div>
                </div>
                <div style="background-color:var(--bg-primary); padding:12px; border-radius:var(--radius-md); text-align:center;">
                  <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase;">Overall CTR</span>
                  <div style="font-size:1.25rem; font-weight:800;">${result.summary.ctr}%</div>
                </div>
                <div style="background-color:var(--bg-primary); padding:12px; border-radius:var(--radius-md); text-align:center;">
                  <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase;">Overall ROAS</span>
                  <div style="font-size:1.25rem; font-weight:800; color:#10b981;">${result.summary.roas}x</div>
                </div>
              </div>

              <!-- Charts row -->
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:24px;">
                <div>
                  <h4 style="font-size:0.85rem; font-weight:600; margin-bottom:8px; text-align:center;">Spend allocation by Platform</h4>
                  <canvas id="perf-spend-chart" style="max-height:160px;"></canvas>
                </div>
                <div>
                  <h4 style="font-size:0.85rem; font-weight:600; margin-bottom:8px; text-align:center;">Revenue by Platform</h4>
                  <canvas id="perf-rev-chart" style="max-height:160px;"></canvas>
                </div>
              </div>

              <!-- Insights Box -->
              <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md); border-left:4px solid var(--primary);">
                ${marked(result.insights)}
              </div>
            ` : `
              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:350px; text-align:center; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:16px;">📊</div>
                <p>Download the CSV template, populate metrics, and upload to generate executive performance dashboards.</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }
};

export const CustomerReviewView = {
  render(state) {
    const result = state.reviewResult;
    const uploadError = state.reviewError;

    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">Customer Review Sentiment Analyzer</h1>
            <p style="color:var(--text-secondary);">Upload customer rating spreadsheets to compile CSAT sentiment analytics.
              <span class="info-icon">i
                <span class="info-tooltip">CSAT: Customer Satisfaction Score. Ratings of 4-5 stars categorize as positive sentiment.</span>
              </span>
            </p>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 2fr; gap:32px; align-items:start;">
          <!-- Controls Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; box-shadow:var(--shadow-sm);">
            <div class="mb-6">
              <h3 style="font-weight:600; font-size:1.05rem; margin-bottom:8px;">1. Download Template</h3>
              <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:12px;">Get a correctly structured feedback CSV template.</p>
              <button class="btn btn-secondary btn-block" onclick="window.app.downloadReviewTemplate()">📥 Download template.csv</button>
            </div>

            <div style="border-top:1px solid var(--border-color); padding-top:20px;">
              <h3 style="font-weight:600; font-size:1.05rem; margin-bottom:8px;">2. Upload Feedback CSV</h3>
              <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:12px;">Select your client review dataset.</p>
              
              <input type="file" id="review-csv-file" accept=".csv" style="display:none;" onchange="window.app.handleReviewUpload(event)">
              <button class="btn btn-primary btn-block" onclick="document.getElementById('review-csv-file').click()">📤 Upload filled CSV</button>
            </div>

            ${uploadError ? `
              <div style="margin-top:16px; background-color:#fef2f2; color:#b91c1c; border:1px solid #fee2e2; padding:12px; border-radius:var(--radius-md); font-size:0.8rem; line-height:1.4;">
                <strong>Upload validation error:</strong><br>${uploadError}
              </div>
            ` : ''}
          </div>

          <!-- Sentiment Report Panel -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; min-height:400px; box-shadow:var(--shadow-sm);">
            ${result ? `
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
                <h3 style="font-weight:700;">AI Review Analyses</h3>
                <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.8rem;" onclick="window.app.saveReviewReport()">Save Project</button>
              </div>

              <!-- CSAT Summary Row -->
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:24px;">
                <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md); text-align:center;">
                  <span style="font-size:0.8rem; color:var(--text-muted); text-transform:uppercase;">Average Rating</span>
                  <div style="font-size:2rem; font-weight:800; color:var(--text-primary);">${result.stats.averageRating} / 5.0</div>
                </div>
                <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md); text-align:center;">
                  <span style="font-size:0.8rem; color:var(--text-muted); text-transform:uppercase;">Net CSAT Score</span>
                  <div style="font-size:2rem; font-weight:800; color:#10b981;">${result.stats.positivePercent}% Positive</div>
                </div>
              </div>

              <!-- Sentiment Distribution Chart -->
              <div style="margin-bottom:24px; max-height:180px; display:flex; justify-content:center;">
                <canvas id="review-sentiment-chart" style="max-width:320px;"></canvas>
              </div>

              <!-- Strategic Suggestions -->
              <div style="background-color:var(--bg-primary); padding:16px; border-radius:var(--radius-md); border-left:4px solid var(--primary);">
                ${marked(result.themes)}
              </div>
            ` : `
              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:350px; text-align:center; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:16px;">⭐</div>
                <p>Input customer reviews CSV to evaluate Net Promoter themes and priority improvements.</p>
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }
};

// --- Milestone 6 Views ---

export const ReportGeneratorView = {
  render(state) {
    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">Executive Report Compiler</h1>
            <p style="color:var(--text-secondary);">Combine all analyzed modules into a printable, corporate-ready marketing report.</p>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 2.2fr; gap:32px; align-items:start;">
          <!-- Controls Card -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:24px; box-shadow:var(--shadow-sm);">
            <h3 style="font-weight:600; font-size:1.05rem; margin-bottom:16px;">Select Report Sections</h3>
            
            <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:24px;">
              <label style="display:flex; align-items:center; gap:10px; font-size:0.9rem; cursor:pointer;">
                <input type="checkbox" id="rep-brand" checked> Brand Strategy Frameworks
              </label>
              <label style="display:flex; align-items:center; gap:10px; font-size:0.9rem; cursor:pointer;">
                <input type="checkbox" id="rep-swot" checked> SWOT Matrix
              </label>
              <label style="display:flex; align-items:center; gap:10px; font-size:0.9rem; cursor:pointer;">
                <input type="checkbox" id="rep-stp" checked> STP Positioning Funnels
              </label>
              <label style="display:flex; align-items:center; gap:10px; font-size:0.9rem; cursor:pointer;">
                <input type="checkbox" id="rep-campaign" checked> Campaign Roadmap & Spend
              </label>
              <label style="display:flex; align-items:center; gap:10px; font-size:0.9rem; cursor:pointer;">
                <input type="checkbox" id="rep-reviews" checked> Customer CSAT & Feedback Summary
              </label>
            </div>

            <button class="btn btn-primary btn-block mb-6" onclick="window.app.compileExecutiveReport()">⚡ Compile Preview</button>
            
            <div style="border-top:1px solid var(--border-color); padding-top:20px; display:flex; flex-direction:column; gap:8px;">
              <button class="btn btn-secondary btn-block" onclick="window.print()">🖨️ Export as PDF (Print)</button>
              <button class="btn btn-secondary btn-block" onclick="window.app.exportReportToWord()">📝 Export to Word Document (.doc)</button>
            </div>
          </div>

          <!-- Report Document Frame -->
          <div style="background-color:white; color:#0f172a; border:1px solid var(--border-color); border-radius:var(--radius-lg); padding:48px; box-shadow:var(--shadow-md); min-height:500px;" id="report-print-area">
            <div id="compiled-document-target" style="line-height:1.6; font-size:0.925rem;">
              <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:350px; text-align:center; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:16px;">📁</div>
                <p>Click "Compile Preview" to bundle active brand matrices and generate the document preview.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
};

export const SettingsView = {
  render(state) {
    return `
      <div class="view-container">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:32px;">
          <div>
            <h1 style="font-size:2rem; font-weight:800; color:var(--text-primary);">Settings & Workspace Settings</h1>
            <p style="color:var(--text-secondary);">Manage system theme behaviors and clear browser data history.</p>
          </div>
        </div>

        <div style="max-width:600px; display:flex; flex-direction:column; gap:24px;">
          <!-- Profile Card -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); padding:24px; border-radius:var(--radius-lg); box-shadow:var(--shadow-sm);">
            <h3 style="font-weight:700; margin-bottom:12px;">Active Account</h3>
            <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:16px;">Logged in as: <strong>${state.user ? state.user.email : 'executive.user@gmail.com'}</strong></p>
            <button class="btn btn-secondary" onclick="window.app.logout()" style="background-color:#fee2e2; color:#dc2626; border-color:#fecaca;">Logout Session</button>
          </div>

          <!-- Preferences Card -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); padding:24px; border-radius:var(--radius-lg); box-shadow:var(--shadow-sm);">
            <h3 style="font-weight:700; margin-bottom:12px;">Visual Theme</h3>
            <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:16px;">Toggle between light and high-contrast dark dashboard interfaces.</p>
            <button class="btn btn-secondary" onclick="window.app.toggleTheme()">🌓 Switch Theme (${state.theme === 'light' ? 'Light Mode' : 'Dark Mode'})</button>
          </div>

          <!-- History card -->
          <div style="background-color:var(--bg-secondary); border:1px solid var(--border-color); padding:24px; border-radius:var(--radius-lg); box-shadow:var(--shadow-sm);">
            <h3 style="font-weight:700; margin-bottom:12px;">Data Management</h3>
            <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:16px;">Clear all local cache values, brand results, and saved project history.</p>
            <button class="btn btn-secondary" onclick="window.app.purgeLocalCache()" style="background-color:#fee2e2; color:#dc2626; border-color:#fecaca;">Purge Cache & Settings</button>
          </div>
        </div>
      </div>
    `;
  }
};

// Marked.js Mini compiler to support clean Markdown formatting on client side
export function marked(markdownText) {
  if (!markdownText) return "";
  let html = markdownText
    .replace(/^#### (.*$)/gim, '<h4 style="font-size:1.05rem; font-weight:700; margin-top:12px; margin-bottom:6px; color:var(--text-primary);">$1</h4>')
    .replace(/^### (.*$)/gim, '<h3 style="font-size:1.15rem; font-weight:700; margin-top:16px; margin-bottom:8px; color:var(--text-primary);">$1</h3>')
    .replace(/^## (.*$)/gim, '<h2 style="font-size:1.35rem; font-weight:700; margin-top:20px; margin-bottom:10px; color:var(--text-primary);">$1</h2>')
    .replace(/^# (.*$)/gim, '<h1 style="font-size:1.6rem; font-weight:800; margin-top:24px; margin-bottom:12px; color:var(--text-primary);">$1</h1>')
    .replace(/^\* (.*$)/gim, '<li style="margin-left:20px; margin-bottom:4px; list-style-type: disc;">$1</li>')
    .replace(/^\- (.*$)/gim, '<li style="margin-left:20px; margin-bottom:4px; list-style-type: circle;">$1</li>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code style="background-color:var(--bg-tertiary); padding:2px 6px; border-radius:4px; font-family:monospace; font-size:0.875rem;">$1</code>')
    .replace(/\n$/gim, '<br />');

  // Mermaid code block replacement
  if (html.includes('```mermaid')) {
    html = html.replace(/```mermaid([\s\S]*?)```/g, function(match, code) {
      const steps = code.trim().split('\n').filter(s => s.includes('-->'));
      const htmlSteps = steps.map((step, idx) => {
        const parts = step.split('-->');
        const text1 = parts[0].replace(/.*\[(.*)\]/, '$1').trim();
        const text2 = parts[1].replace(/.*\[(.*)\]/, '$1').trim();
        if (idx === 0) {
          return `<div style="display:flex; flex-direction:column; align-items:center; gap:8px;">
            <div style="background-color:var(--primary); color:white; padding:8px 16px; border-radius:8px; font-size:0.8rem; font-weight:600;">${text1}</div>
            <div style="color:var(--text-muted);">↓</div>
            <div style="background-color:var(--primary); color:white; padding:8px 16px; border-radius:8px; font-size:0.8rem; font-weight:600;">${text2}</div>
          </div>`;
        } else {
          return `<div style="display:flex; flex-direction:column; align-items:center; gap:8px; margin-top:8px;">
            <div style="color:var(--text-muted);">↓</div>
            <div style="background-color:var(--primary); color:white; padding:8px 16px; border-radius:8px; font-size:0.8rem; font-weight:600;">${text2}</div>
          </div>`;
        }
      }).join('');
      return `<div style="padding:16px; display:flex; flex-direction:column; align-items:center; background-color:var(--bg-secondary); border-radius:8px; border:1px dashed var(--border-color);">${htmlSteps}</div>`;
    });
  }

  // Table replacement
  if (html.includes('|')) {
    const lines = html.split('\n');
    let tableHtml = '<table style="width:100%; border-collapse:collapse; margin:16px 0; font-size:0.875rem;">';
    let inTable = false;
    let headerProcessed = false;

    lines.forEach((line) => {
      if (line.trim().startsWith('|')) {
        inTable = true;
        const columns = line.split('|').map(c => c.trim()).filter(c => c !== '');
        
        // Skip separator row
        if (line.includes(':---') || line.includes('---:')) {
          return;
        }

        tableHtml += '<tr style="border-bottom:1px solid var(--border-color);">';
        columns.forEach(col => {
          if (!headerProcessed) {
            tableHtml += `<th style="padding:10px; text-align:left; font-weight:600; background-color:var(--bg-tertiary);">${col}</th>`;
          } else {
            tableHtml += `<td style="padding:10px;">${col}</td>`;
          }
        });
        tableHtml += '</tr>';
        if (!headerProcessed) {
          headerProcessed = true;
        }
      } else {
        if (inTable) {
          tableHtml += '</table>';
          inTable = false;
          headerProcessed = false;
        }
      }
    });

    if (inTable) {
      tableHtml += '</table>';
    }

    html = html.replace(/\|[\s\S]*?\|/g, '');
    html += tableHtml;
  }

  return html;
}
