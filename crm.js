// Port of src/app/components/CRMPage.tsx
(function () {
  const SUPPORTING_DOCS = ['Scanned copy of the POD', 'Damaged part Photo', 'Photos of Primary Box', 'Photos of Shipment box', 'Photos of MRP sticker'];

  const INSTRUCTIONS = [
    { num: 1, text: 'Transport claim should be sent within ', highlight: '10 days from the receipt of consignment', rest: ' and Warehouse claim should be sent within ', highlight2: '60 days from LR date' },
    { num: 2, text: 'Put a remark on LR copy if consignment delivered Short/Damaged/Open condition by transporter', highlight: '', rest: '', highlight2: '' },
    { num: 3, text: 'Pl take open deliveries in case of ', highlight: 'damaged carton delivered by transporter', rest: ' & put remark on LR copy', highlight2: '' },
    { num: 4, text: 'For transport claim scan copy of the LR acknowledgement ', highlight: 'should be attached with mail*', rest: '', highlight2: '' },
    { num: 5, text: 'LR acknowledgement should be handed over to transporter at the time of consignment delivery', highlight: '', rest: '', highlight2: '' },
    { num: 6, text: 'For transport claim survey report is required ', highlight: 'for claim value Rs 20000/- (Twenty Thousand Rs)', rest: '', highlight2: '' },
    { num: 7, text: 'One Invoice - One Claim Form ', highlight: 'to be filled for claim lodging', rest: '', highlight2: '' },
    { num: 8, text: 'For Short Supply claims required the ', highlight: 'photograph of boxes from all 6 side*', rest: '', highlight2: '' },
    { num: 9, text: 'For Wrong Supply claims required the photograph of wrong part including with the photograph of MRP, Barcode & TO sticker posted on the part along with the photograph of boxes with destination sticker*', highlight: '', rest: '', highlight2: '' },
    { num: 10, text: 'For Damage claims required the ', highlight: 'photograph of damage part', rest: ' including with the photograph of boxes from all 6 side along with the internal support provided inside the box*', highlight2: '' },
    { num: 11, text: 'For windshield glass shipment, ask transporter to open box in front of you. Observe & mention remark on LR/POD before accepting material from transporter.', highlight: '', rest: '', highlight2: '' },
    { num: 12, text: 'In case of sales return against accepted wrong, rusty, damage, incomplete part, credit note will be reverse if sales return not received within 30 days from when intimation mail given by claim team.', highlight: '', rest: '', highlight2: '' },
  ];

  const COLUMNS = ['Part No. Selected', 'Part Description', 'Part No. Request*', 'Part No. Received', 'Order Qty.', 'Received Qty.', 'Invoice Qty.'];

  const inputBase = 'w-full px-3 py-2 text-sm bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/40 focus:outline-none focus:border-[#e31837] focus:bg-white dark:focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(227,24,55,0.15)] transition-all';

  const state = {
    claimOpen: true,
    detailsOpen: true,
    agreed: false,
    rows: [emptyRow()],
  };

  function emptyRow() {
    const row = {};
    COLUMNS.forEach((c) => (row[c] = ''));
    return row;
  }

  function sectionHeader(title, open, toggleAttr) {
    return `
      <button data-toggle="${toggleAttr}" class="w-full flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-white/10 bg-gradient-to-r from-slate-50 dark:from-white/[0.03] to-transparent text-slate-900 dark:text-white transition-colors hover:bg-slate-100/60 dark:hover:bg-white/[0.05]">
        <span class="flex items-center gap-2.5">
          <span class="w-1 h-4 rounded-full bg-[#e31837]"></span>
          <span class="text-[11px] font-semibold uppercase tracking-widest text-rose-500 dark:text-rose-300">${title}</span>
        </span>
        <i data-lucide="${open ? 'chevron-up' : 'chevron-down'}" class="w-4 h-4 text-slate-400 dark:text-white/60"></i>
      </button>`;
  }

  function fieldLabel(label, required) {
    return `<label class="block text-xs font-medium mb-1.5 text-slate-600 dark:text-white/70">${label}${required ? '<span class="text-rose-500 dark:text-rose-300 ml-0.5">*</span>' : ''}</label>`;
  }

  function inputField(placeholder, type) {
    return `<input type="${type || 'text'}" placeholder="${placeholder}" class="${inputBase}" />`;
  }

  function selectField(options, placeholder) {
    const bgUrl = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")";
    return `
      <select class="${inputBase} appearance-none pr-8 bg-no-repeat" style="background-image:${bgUrl};background-position:right 0.75rem center">
        <option value="" class="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">${placeholder}</option>
        ${options.map((o) => `<option class="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">${o}</option>`).join('')}
      </select>`;
  }

  function uploadField(placeholder) {
    return `
      <div class="flex gap-2">
        <div class="flex-1 flex items-center gap-2 px-3 py-2 text-sm bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 rounded-lg text-slate-500 dark:text-white/50 cursor-pointer hover:border-[#e31837]/40 hover:bg-white dark:hover:bg-white/[0.06] transition-colors">
          <i data-lucide="upload" class="w-3.5 h-3.5 flex-shrink-0"></i>
          <span class="truncate">${placeholder}</span>
        </div>
        <button class="px-3 py-2 bg-gradient-to-r from-[#e31837] to-[#ff6b6b] hover:brightness-110 text-white rounded-lg transition-all flex-shrink-0 shadow-lg shadow-red-500/20 ring-1 ring-white/10">
          <i data-lucide="upload" class="w-4 h-4"></i>
        </button>
      </div>`;
  }

  function claimDetailsSectionMarkup() {
    if (!state.claimOpen) return '';
    return `
      <div class="relative p-5 space-y-5">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>${fieldLabel('Dealer Code')}${inputField('Sr01101')}</div>
          <div>${fieldLabel('Dealer Name')}${inputField('RANDHAWA MOTORS')}</div>
          <div>${fieldLabel('Plant', true)}${selectField(['Plant A', 'Plant B', 'Plant C'], 'Select Plant')}</div>
          <div>${fieldLabel('Query Type', true)}${selectField(['Warehouse Claims', 'Transport Claims'], 'Warehouse Claims')}</div>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>${fieldLabel('Sub Query Type')}${selectField(['Damage Supply', 'Short Supply', 'Wrong Supply'], 'Damage Supply')}</div>
          <div>${fieldLabel('G.C.Note/RR/LR No')}${inputField('Enter G.C.Note/RR/LR No')}</div>
          <div>${fieldLabel('G.C.Note/RR/LR Date')}${inputField('Enter G.C.Note/RR/LR Date', 'date')}</div>
          <div>${fieldLabel('Transporter Name')}${inputField('Enter Transporter Name')}</div>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>${fieldLabel('Invoice Date')}${inputField('Enter M&M Invoice Date', 'date')}</div>
          <div>${fieldLabel('Invoice No')}${inputField('Enter M&M Invoice No')}</div>
          <div>${fieldLabel('Delivery Date')}${inputField('Enter Delivery Date', 'date')}</div>
          <div>${fieldLabel('Delivery No')}${inputField('Enter Delivery No')}</div>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>${fieldLabel('No of cases received')}${inputField('Enter No of cases received')}</div>
          <div>${fieldLabel('No of cases in LR')}${inputField('Enter No of cases in LR')}</div>
          <div>${fieldLabel('No of cases received short')}${inputField('Enter No of cases received Short')}</div>
          <div>${fieldLabel('Upload File')}${uploadField('Click to Attach POD')}</div>
        </div>
        <div class="max-w-xs">
          ${fieldLabel('Upload Exceptional Doc')}
          ${uploadField('Click to Attach Exceptional Doc')}
        </div>
        <div class="flex items-start gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-3 rounded-lg">
          <i data-lucide="alert-circle" class="w-4 h-4 text-amber-600 dark:text-amber-300 flex-shrink-0 mt-0.5"></i>
          <p class="text-xs text-amber-700 dark:text-amber-200/90 font-medium">You can upload multiple supporting documents at a time.</p>
        </div>

        <div>
          <p class="mb-3 text-[11px] font-semibold uppercase tracking-widest text-rose-500 dark:text-rose-300">Supporting Documents</p>
          <div class="border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden">
            <div class="grid grid-cols-12 bg-slate-50 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/10 px-4 py-2.5">
              <span class="col-span-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-white/60">Supporting Doc Name</span>
              <span class="col-span-5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-white/60">Attachment</span>
              <span class="col-span-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-white/60">Date</span>
            </div>
            ${SUPPORTING_DOCS.map((doc, i) => `
              <div class="grid grid-cols-12 items-center px-4 py-3 gap-3 ${i < SUPPORTING_DOCS.length - 1 ? 'border-b border-slate-100 dark:border-white/5' : ''} hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors">
                <div class="col-span-4 flex items-center gap-2">
                  <i data-lucide="file-text" class="w-3.5 h-3.5 text-rose-500 dark:text-rose-300 flex-shrink-0"></i>
                  <span class="text-xs font-medium text-slate-700 dark:text-white/80">${doc}</span>
                </div>
                <div class="col-span-5">
                  <label class="flex items-center gap-2 px-3 py-2 border border-slate-200 dark:border-white/10 rounded-lg cursor-pointer hover:border-[#e31837]/40 hover:bg-slate-50 dark:hover:bg-white/[0.04] transition-colors bg-white dark:bg-white/[0.02] text-slate-500 dark:text-white/60 hover:text-rose-600 dark:hover:text-rose-200 text-xs">
                    <i data-lucide="upload" class="w-3.5 h-3.5"></i>
                    <span>Choose file</span>
                    <input type="file" class="hidden" />
                  </label>
                </div>
                <div class="col-span-3">
                  <input type="date" value="2026-04-09" class="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:border-[#e31837] focus:bg-white dark:focus:bg-white/[0.06] transition-all" />
                </div>
              </div>`).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            ${fieldLabel('Remarks')}
            <textarea placeholder="Enter reason" rows="4" class="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/40 focus:outline-none focus:border-[#e31837] focus:bg-white dark:focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(227,24,55,0.15)] transition-all resize-none"></textarea>
          </div>
          <div>
            ${fieldLabel('Message Window')}
            <textarea placeholder="Enter reason" rows="4" class="w-full px-3 py-2.5 text-sm bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-white/40 focus:outline-none focus:border-[#e31837] focus:bg-white dark:focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(227,24,55,0.15)] transition-all resize-none"></textarea>
          </div>
        </div>
      </div>`;
  }

  function addDetailsSectionMarkup() {
    if (!state.detailsOpen) return '';
    return `
      <div class="relative p-5">
        <div class="border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden">
          <div class="grid bg-slate-50 dark:bg-white/[0.03] border-b border-slate-200 dark:border-white/10" style="grid-template-columns:2rem repeat(7, 1fr)">
            <div class="px-2 py-3"></div>
            ${COLUMNS.map((h) => `
              <div class="px-3 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-white/60 border-l border-slate-200 dark:border-white/10 first:border-l-0">
                ${h.replace('*', '')}${h.includes('*') ? '<span class="text-rose-500 dark:text-rose-300 ml-0.5">*</span>' : ''}
              </div>`).join('')}
          </div>
          <div class="divide-y divide-slate-100 dark:divide-white/5">
            ${state.rows.map((row, rowIdx) => `
              <div class="grid items-center hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors group" style="grid-template-columns:2rem repeat(7, 1fr)">
                <div class="flex items-center justify-center py-2.5">
                  <span class="text-xs text-slate-400 dark:text-white/40 font-mono">${rowIdx + 1}</span>
                </div>
                ${COLUMNS.map((col) => `
                  <div class="border-l border-slate-100 dark:border-white/5">
                    <input data-row="${rowIdx}" data-col="${col}" value="${row[col]}" class="w-full px-3 py-2.5 text-sm bg-transparent focus:outline-none focus:bg-slate-100/50 dark:focus:bg-white/[0.05] text-slate-900 dark:text-white placeholder:text-slate-300 dark:placeholder:text-white/25 transition-colors" placeholder="—" />
                  </div>`).join('')}
              </div>`).join('')}
          </div>
        </div>

        <div class="flex items-center gap-3 mt-3">
          <button id="crm-add-row" class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#e31837] to-[#ff6b6b] hover:brightness-110 text-white text-xs font-medium rounded-lg shadow-lg shadow-red-500/30 ring-1 ring-white/10 transition-all active:scale-[0.98]">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i> Add Row
          </button>
          ${state.rows.length > 1 ? `
            <button id="crm-remove-row" class="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-white/[0.04] hover:bg-rose-50 dark:hover:bg-rose-500/[0.08] text-slate-600 dark:text-white/70 hover:text-rose-600 dark:hover:text-rose-300 text-xs font-medium rounded-lg border border-slate-200 dark:border-white/10 hover:border-rose-500/30 transition-all">
              <i data-lucide="trash-2" class="w-3.5 h-3.5"></i> Remove Last
            </button>` : ''}
          <span class="text-xs text-slate-400 dark:text-white/40 font-mono ml-auto">${state.rows.length} ${state.rows.length === 1 ? 'row' : 'rows'} added</span>
        </div>
      </div>`;
  }

  function render() {
    const mount = document.getElementById('page-content');
    if (!mount) return;

    mount.innerHTML = `
      <div class="space-y-6 w-full">
        <div class="flex items-center justify-between">
          <div>
            <div class="flex items-center gap-2 text-xs text-slate-500 dark:text-white/50 mb-1.5">
              <span>CRM</span><span>/</span>
              <span class="text-rose-500 dark:text-rose-300 font-medium">Quality PPM Claim Request</span>
            </div>
            <h1 class="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-3">
              <div class="p-2 bg-gradient-to-br from-[#e31837] to-[#ff6b6b] rounded-xl shadow-lg shadow-red-500/30 ring-1 ring-white/10">
                <i data-lucide="clipboard-list" class="w-5 h-5 text-white"></i>
              </div>
              Quality PPM Claim Request
            </h1>
          </div>
        </div>

        <div class="relative bg-white dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_16px_rgba(0,0,0,0.35)] border border-slate-200 dark:border-white/10 overflow-hidden">
          <div class="absolute -top-20 -right-16 w-56 h-56 bg-[#e31837]/8 dark:bg-[#e31837]/15 rounded-full blur-3xl pointer-events-none"></div>
          ${sectionHeader('Claim Details', state.claimOpen, 'claimOpen')}
          ${claimDetailsSectionMarkup()}
        </div>

        <div class="relative bg-white dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_16px_rgba(0,0,0,0.35)] border border-slate-200 dark:border-white/10 overflow-hidden">
          <div class="absolute -bottom-20 -left-16 w-56 h-56 bg-indigo-500/8 dark:bg-indigo-500/15 rounded-full blur-3xl pointer-events-none"></div>
          ${sectionHeader('Add Details', state.detailsOpen, 'detailsOpen')}
          ${addDetailsSectionMarkup()}
        </div>

        <div class="relative bg-white dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_16px_rgba(0,0,0,0.35)] border border-slate-200 dark:border-white/10 px-5 py-4 flex items-center justify-between gap-4">
          <label class="flex items-center gap-3 cursor-pointer group">
            <div id="crm-agree-checkbox" class="w-4 h-4 rounded flex items-center justify-center border-2 transition-all flex-shrink-0 ${state.agreed ? 'bg-[#e31837] border-[#e31837]' : 'border-slate-300 dark:border-white/20 group-hover:border-[#e31837]/70 bg-slate-50 dark:bg-white/[0.04]'}">
              ${state.agreed ? '<i data-lucide="check-square" class="w-3 h-3 text-white"></i>' : ''}
            </div>
            <span class="text-xs text-slate-600 dark:text-white/70">I had read and adhered to all the process parameters as listed below.</span>
          </label>
          <button ${state.agreed ? '' : 'disabled'} class="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all active:scale-[0.98] ${state.agreed ? 'bg-gradient-to-r from-[#e31837] to-[#ff6b6b] hover:brightness-110 text-white shadow-lg shadow-red-500/30 ring-1 ring-white/10' : 'bg-slate-100 dark:bg-white/[0.04] text-slate-400 dark:text-white/30 border border-slate-200 dark:border-white/10 cursor-not-allowed'}">
            <i data-lucide="send" class="w-4 h-4"></i> Submit
          </button>
        </div>

        <div class="relative bg-white dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl shadow-[0_2px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_2px_16px_rgba(0,0,0,0.35)] border border-slate-200 dark:border-white/10 overflow-hidden">
          <div class="absolute -top-16 -right-12 w-44 h-44 bg-amber-500/8 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div class="relative px-5 py-3.5 border-b border-slate-200 dark:border-white/10 bg-gradient-to-r from-slate-50 dark:from-white/[0.03] to-transparent flex items-center gap-2.5">
            <div class="p-1.5 bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/30 rounded-lg">
              <i data-lucide="alert-circle" class="w-3.5 h-3.5 text-amber-600 dark:text-amber-300"></i>
            </div>
            <span class="text-[11px] font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-300">Instructions</span>
          </div>
          <div class="relative p-5 space-y-2.5">
            ${INSTRUCTIONS.map((note) => `
              <div class="flex items-start gap-3 text-slate-600 dark:text-white/70 leading-relaxed text-[13px]">
                <span class="w-5 h-5 bg-[#e31837]/10 dark:bg-[#e31837]/15 border border-[#e31837]/30 text-rose-600 dark:text-rose-300 font-semibold rounded-full flex items-center justify-center flex-shrink-0 text-[10px] mt-0.5">${note.num}</span>
                <p>
                  ${note.text}
                  ${note.highlight ? `<span class="text-rose-600 dark:text-rose-300 font-medium">${note.highlight}</span>` : ''}
                  ${note.rest}
                  ${note.highlight2 ? `<span class="text-rose-600 dark:text-rose-300 font-medium">${note.highlight2}</span>` : ''}
                </p>
              </div>`).join('')}
          </div>
        </div>
      </div>`;

    if (window.lucide) window.lucide.createIcons();
    wireEvents();
  }

  function wireEvents() {
    document.querySelectorAll('[data-toggle]').forEach((el) => {
      el.addEventListener('click', () => {
        const key = el.getAttribute('data-toggle');
        state[key] = !state[key];
        render();
      });
    });

    document.querySelectorAll('[data-row]').forEach((el) => {
      el.addEventListener('input', () => {
        const rowIdx = Number(el.getAttribute('data-row'));
        const col = el.getAttribute('data-col');
        state.rows[rowIdx][col] = el.value;
      });
    });

    const addBtn = document.getElementById('crm-add-row');
    if (addBtn) addBtn.addEventListener('click', () => { state.rows.push(emptyRow()); render(); });

    const removeBtn = document.getElementById('crm-remove-row');
    if (removeBtn) removeBtn.addEventListener('click', () => { state.rows.pop(); render(); });

    const agreeBox = document.getElementById('crm-agree-checkbox');
    if (agreeBox) agreeBox.addEventListener('click', () => { state.agreed = !state.agreed; render(); });
  }

  window.MDarpanCRM = { mount: render };
  window.MDarpanPage = { mount: render };
})();
