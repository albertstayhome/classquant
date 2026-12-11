/**
 * Per-Class Group Manager (班級分組名單管理中心)
 * Allows teachers to configure class-specific student groups cleanly:
 * - Sequential, Snake-balanced, or Random auto-grouping (2~12 groups)
 * - 1-tap group creation, inline rename, deletion & quick member assignment
 * - 1-tap "Select Group & Score" jump straight back to Classroom Matrix
 */

class GroupManager {
  constructor(store) {
    this.store = store;
    this.currentClassId = '801';
    this.activeGroupId = null;
    this.editingGroupId = null;
    this.autoGroupCount = 6;
  }

  _escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  _resolveClassId(preferred = null) {
    const classes = this.store.getClasses ? this.store.getClasses() : {};
    const keys = Object.keys(classes);
    let cid = preferred || window.appState?.currentClassId || this.currentClassId;
    if (!cid || !classes[cid]) cid = keys[0] || '801';
    this.currentClassId = cid;
    return cid;
  }

  switchClass(classId) {
    this.currentClassId = classId;
    this.activeGroupId = null;
    this.editingGroupId = null;
    if (window.appState && window.appState.currentClassId !== classId) {
      window.appState.handleManualClassChange(classId);
      return;
    }
    this.render('group-manager-view', classId);
  }

  setAutoGroupCount(val) {
    this.autoGroupCount = Math.max(2, Math.min(12, parseInt(val, 10) || 6));
  }

  selectActiveGroup(groupId) {
    this.activeGroupId = groupId;
    this.editingGroupId = null;
    this.render('group-manager-view', this.currentClassId);
  }

  startRenameGroup(groupId, evt) {
    if (evt) evt.stopPropagation();
    this.editingGroupId = groupId;
    this.activeGroupId = groupId;
    this.render('group-manager-view', this.currentClassId);
    setTimeout(() => {
      const inp = document.getElementById(`group-rename-input-${groupId}`);
      if (inp) {
        inp.focus();
        inp.select();
      }
    }, 30);
  }

  cancelRenameGroup(evt) {
    if (evt) evt.stopPropagation();
    this.editingGroupId = null;
    this.render('group-manager-view', this.currentClassId);
  }

  saveRenameGroup(groupId, evt) {
    if (evt) evt.stopPropagation();
    const inp = document.getElementById(`group-rename-input-${groupId}`);
    const val = inp ? inp.value.trim() : '';
    if (!val) {
      window.appState?.showToast('請輸入組別名稱', 'warning');
      return;
    }
    if (this.store.renameClassGroup(this.currentClassId, groupId, val)) {
      this.editingGroupId = null;
      if (window.appState?.playPop) window.appState.playPop();
      window.appState?.showToast(`✅ 已更名為「${val}」`, 'success');
      this.render('group-manager-view', this.currentClassId);
    }
  }

  addGroup(classId = this.currentClassId) {
    const cid = this._resolveClassId(classId);
    const created = this.store.addClassGroup(cid);
    if (created) {
      this.activeGroupId = created.id;
      this.editingGroupId = null;
      if (window.appState?.playPop) window.appState.playPop();
      window.appState?.showToast(`➕ 已新增「${created.name}」，可直接點下方學生加入`, 'success');
      this.render('group-manager-view', cid);
    }
  }

  deleteGroup(classId, groupId, evt) {
    if (evt) evt.stopPropagation();
    if (this.store.deleteClassGroup(classId, groupId)) {
      if (this.activeGroupId === groupId) this.activeGroupId = null;
      if (this.editingGroupId === groupId) this.editingGroupId = null;
      if (window.appState?.playPop) window.appState.playPop();
      window.appState?.showToast('🗑️ 已刪除該組（組員已回到未分組）', 'info');
      this.render('group-manager-view', classId);
    }
  }

  removeStudentFromGroup(classId, seatNo, evt) {
    if (evt) evt.stopPropagation();
    this.store.assignStudentToGroup(classId, seatNo, null);
    if (window.appState?.playPop) window.appState.playPop();
    this.render('group-manager-view', classId);
  }

  assignStudentToActiveGroup(classId, seatNo) {
    const groups = this.store.getClassGroups(classId);
    if (!groups || groups.length === 0) {
      const firstGrp = this.store.addClassGroup(classId, '第 1 組');
      this.activeGroupId = firstGrp.id;
      this.store.assignStudentToGroup(classId, seatNo, firstGrp.id);
      if (window.appState?.playPop) window.appState.playPop();
      this.render('group-manager-view', classId);
      return;
    }
    const targetId = (this.activeGroupId && groups.some(g => g.id === this.activeGroupId))
      ? this.activeGroupId
      : groups[0].id;
    this.activeGroupId = targetId;
    this.store.toggleStudentInGroup(classId, seatNo, targetId);
    if (window.appState?.playPop) window.appState.playPop();
    this.render('group-manager-view', classId);
  }

  autoGenerate(classId, mode) {
    const sel = document.getElementById('group-auto-count-select');
    const count = sel ? parseInt(sel.value, 10) : this.autoGroupCount;
    this.autoGroupCount = Math.max(2, Math.min(12, count || 6));
    const groups = this.store.autoGenerateClassGroups(classId, this.autoGroupCount, mode);
    this.activeGroupId = groups[0]?.id || null;
    this.editingGroupId = null;
    if (window.appState?.playChime) window.appState.playChime();
    const modeLabel = mode === 'sequential' ? '依座號順序' : mode === 'snake' ? '交錯 S 型均分' : '隨機分組';
    window.appState?.showToast(`✨ 已為本班完成【${this.autoGroupCount} 組 • ${modeLabel}】`, 'success');
    this.render('group-manager-view', classId);
  }

  clearAllGroups(classId) {
    this.store.clearClassGroups(classId);
    this.activeGroupId = null;
    this.editingGroupId = null;
    if (window.appState?.playPop) window.appState.playPop();
    window.appState?.showToast('已清空本班所有分組名單', 'info');
    this.render('group-manager-view', classId);
  }

  jumpToMatrixWithGroup(classId, groupId, evt) {
    if (evt) evt.stopPropagation();
    if (window.matrixView?.selectGroupAndFocusMatrix) {
      window.matrixView.selectGroupAndFocusMatrix(classId, groupId);
    }
  }

  render(containerId = 'group-manager-view', preferredClassId = null) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const classId = this._resolveClassId(preferredClassId);
    const classes = this.store.getClasses ? this.store.getClasses() : {};
    const cls = this.store.getClass ? this.store.getClass(classId) : null;
    const isOAA = (this.store?.getTheme?.() || 'kitty') === 'oaa';

    if (!cls) {
      container.innerHTML = `
        <div class="p-8 text-center rounded-3xl border ${isOAA ? 'bg-[#220d18] border-amber-500/40 text-amber-200' : 'bg-white border-pink-200 text-slate-600'} font-bold text-sm">
          尚無班級資料，請先至「⋯ 更多 ➔ 📝 班級與名單管理」建立班級。
        </div>
      `;
      return;
    }

    const students = [...(this.store.getStudents(classId) || [])].sort((a, b) => Number(a.seatNo) - Number(b.seatNo));
    const studentMap = {};
    students.forEach(s => {
      const cleanName = window.cqCleanStudentName ? window.cqCleanStudentName(s.name, s.seatNo) : s.name;
      studentMap[Number(s.seatNo)] = { ...s, cleanName };
    });

    const groups = this.store.getClassGroups ? this.store.getClassGroups(classId) : [];
    if (groups.length > 0 && (!this.activeGroupId || !groups.some(g => g.id === this.activeGroupId))) {
      this.activeGroupId = groups[0].id;
    }
    const activeGroup = groups.find(g => g.id === this.activeGroupId) || null;

    const studentGroupMap = {};
    groups.forEach(g => {
      (g.members || []).forEach(sn => {
        studentGroupMap[Number(sn)] = g;
      });
    });

    const assignedCount = Object.keys(studentGroupMap).length;
    const unassignedStudents = students.filter(s => !studentGroupMap[Number(s.seatNo)]);
    const displayClassName = this.store.getClassQualifiedName ? this.store.getClassQualifiedName(classId) : cls.name;

    const groupPaletteOAA = [
      'border-amber-400/55 bg-[#260e1c]',
      'border-cyan-400/50 bg-[#141729]',
      'border-emerald-400/50 bg-[#10211a]',
      'border-rose-400/50 bg-[#290e19]',
      'border-violet-400/50 bg-[#1c102b]',
      'border-sky-400/50 bg-[#101c2d]'
    ];
    const groupPaletteKitty = [
      'border-pink-300 bg-white',
      'border-sky-300 bg-white',
      'border-emerald-300 bg-white',
      'border-amber-300 bg-white',
      'border-purple-300 bg-white',
      'border-rose-300 bg-white'
    ];

    container.innerHTML = `
      <!-- Header & Class Switcher -->
      <div class="rounded-3xl p-3.5 sm:p-5 mb-4 border shadow-sm ${isOAA ? 'bg-[#220d18] border-amber-500/45 text-white' : 'glass-card border-pink-200 bg-white text-slate-900'}">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-3.5 border-b ${isOAA ? 'border-amber-500/25' : 'border-pink-100'}">
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-2">
              <h2 class="text-base sm:text-xl font-black ${isOAA ? 'text-amber-200' : 'text-slate-900'}">
                🧩 ${this._escapeHtml(displayClassName)} • 班級分組名單
              </h2>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-black whitespace-nowrap ${isOAA ? 'bg-amber-950 text-amber-300 border border-amber-500/45' : 'bg-pink-100 text-pink-800 border border-pink-200'}">
                ${groups.length} 組 • 已分組 ${assignedCount}/${students.length} 人
              </span>
            </div>
            <p class="text-xs ${isOAA ? 'text-amber-200/75' : 'text-slate-500'} font-medium mt-1">
              可依各班個別設定組別；於「課堂點記」可一鍵選取整組同時加扣分
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" onclick="appState.switchTab('matrix')" class="min-h-[38px] px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-black transition flex items-center gap-1 whitespace-nowrap cursor-pointer ${isOAA ? 'border-amber-500/60 bg-[#170610] hover:bg-rose-950 text-amber-200' : 'border-pink-300 bg-white hover:bg-pink-50 text-pink-700'}">
              <span>←</span><span>返回座位點記</span>
            </button>
            <select onchange="groupManager.switchClass(this.value)" class="min-h-[38px] rounded-xl border px-3 py-1.5 text-xs sm:text-sm font-bold focus:outline-none cursor-pointer ${isOAA ? 'bg-[#170610] border-amber-500/60 text-amber-200' : 'bg-white border-pink-300 text-slate-800'}">
              ${Object.values(classes).map(c => `
                <option value="${this._escapeHtml(c.id)}" ${c.id === classId ? 'selected' : ''}>${this._escapeHtml(this.store.getClassQualifiedName ? this.store.getClassQualifiedName(c.id) : c.name)}</option>
              `).join('')}
            </select>
          </div>
        </div>

        <!-- Quick Auto-Group & Add Group Controls -->
        <div class="pt-3 flex flex-wrap items-center gap-2 text-xs">
          <label class="flex items-center gap-1.5 font-black ${isOAA ? 'text-amber-200' : 'text-slate-700'} whitespace-nowrap">
            <span>一鍵分成</span>
            <select id="group-auto-count-select" onchange="groupManager.setAutoGroupCount(this.value)" class="min-h-[34px] rounded-xl border px-2 py-1 font-mono font-black cursor-pointer ${isOAA ? 'bg-[#15060e] border-amber-500/50 text-amber-300' : 'bg-pink-50 border-pink-300 text-pink-800'}">
              ${[2,3,4,5,6,7,8,9,10,11,12].map(n => `<option value="${n}" ${this.autoGroupCount === n ? 'selected' : ''}>${n} 組</option>`).join('')}
            </select>
          </label>
          <button type="button" onclick="groupManager.autoGenerate('${this._escapeHtml(classId)}', 'sequential')" class="min-h-[36px] px-3 py-1.5 rounded-xl font-black transition cursor-pointer whitespace-nowrap ${isOAA ? 'bg-[#170610] border border-amber-500/45 text-amber-200 hover:bg-[#2d0f1e]' : 'bg-pink-50 border border-pink-200 text-pink-800 hover:bg-pink-100'}">
            📐 依座號分組
          </button>
          <button type="button" onclick="groupManager.autoGenerate('${this._escapeHtml(classId)}', 'snake')" class="min-h-[36px] px-3 py-1.5 rounded-xl font-black transition cursor-pointer whitespace-nowrap ${isOAA ? 'bg-[#170610] border border-cyan-500/45 text-cyan-200 hover:bg-[#161a2c]' : 'bg-sky-50 border border-sky-200 text-sky-800 hover:bg-sky-100'}">
            🔄 交錯均分
          </button>
          <button type="button" onclick="groupManager.autoGenerate('${this._escapeHtml(classId)}', 'random')" class="min-h-[36px] px-3 py-1.5 rounded-xl font-black transition cursor-pointer whitespace-nowrap ${isOAA ? 'bg-[#170610] border border-emerald-500/45 text-emerald-200 hover:bg-[#10221a]' : 'bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100'}">
            🎲 隨機分組
          </button>
          <button type="button" id="add-class-group-btn" onclick="groupManager.addGroup('${this._escapeHtml(classId)}')" class="min-h-[36px] px-3 py-1.5 rounded-xl font-black transition cursor-pointer whitespace-nowrap text-white shadow-sm ${isOAA ? 'bg-gradient-to-r from-amber-600 to-rose-700 hover:from-amber-500 hover:to-rose-600' : 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600'}">
            ➕ 新增一組
          </button>
          ${groups.length > 0 ? `
            <button type="button" onclick="groupManager.clearAllGroups('${this._escapeHtml(classId)}')" class="min-h-[36px] px-3 py-1.5 rounded-xl font-bold transition cursor-pointer whitespace-nowrap ${isOAA ? 'bg-rose-950/70 border border-rose-500/40 text-rose-300 hover:bg-rose-900' : 'bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100'}">
              🗑️ 清空分組
            </button>
          ` : ''}
        </div>
      </div>

      <!-- Group Cards Grid -->
      ${groups.length === 0 ? `
        <div class="rounded-3xl p-8 mb-5 border-2 border-dashed text-center ${isOAA ? 'bg-[#1b0813] border-amber-500/35 text-amber-200/80' : 'bg-pink-50/40 border-pink-300 text-slate-600'}">
          <div class="text-3xl mb-2">🧩</div>
          <div class="text-sm sm:text-base font-black mb-1">本班尚未建立任何組別</div>
          <p class="text-xs opacity-80">可點擊上方「📐 依座號分組」或「➕ 新增一組」快速建立班級小組名單</p>
        </div>
      ` : `
        <div id="group-cards-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-5">
          ${groups.map((grp, idx) => {
            const isActive = activeGroup && activeGroup.id === grp.id;
            const isEditing = this.editingGroupId === grp.id;
            const pal = (isOAA ? groupPaletteOAA : groupPaletteKitty)[idx % 6];
            const activeRing = isActive
              ? (isOAA ? 'ring-2 ring-amber-400 shadow-[0_0_18px_rgba(251,191,36,0.22)]' : 'ring-2 ring-pink-500 shadow-md')
              : '';
            const memberChips = (grp.members || []).map(sn => {
              const st = studentMap[Number(sn)];
              if (!st) return '';
              return `
                <span class="inline-flex items-center gap-1 px-2 py-1 rounded-xl text-xs font-bold border whitespace-nowrap ${isOAA ? 'bg-black/35 border-amber-500/35 text-white' : 'bg-pink-50/80 border-pink-200 text-slate-800'}">
                  <span class="font-mono text-[11px] ${isOAA ? 'text-amber-300' : 'text-pink-700'}">${String(st.seatNo).padStart(2, '0')}</span>
                  <span>${this._escapeHtml(st.cleanName)}</span>
                  <button type="button" onclick="groupManager.removeStudentFromGroup('${this._escapeHtml(classId)}', ${st.seatNo}, event)" class="ml-0.5 w-4 h-4 rounded-full inline-flex items-center justify-center text-[10px] font-black cursor-pointer ${isOAA ? 'hover:bg-rose-800 text-rose-300' : 'hover:bg-rose-200 text-rose-600'}" title="移出此組">✕</button>
                </span>
              `;
            }).join('');

            return `
              <div data-group-id="${this._escapeHtml(grp.id)}" onclick="groupManager.selectActiveGroup('${this._escapeHtml(grp.id)}')"
                class="group-card-item rounded-2xl p-3.5 border-2 transition cursor-pointer flex flex-col justify-between gap-3 ${pal} ${activeRing}">
                <div>
                  <div class="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b ${isOAA ? 'border-white/10' : 'border-pink-100'}">
                    <div class="min-w-0 flex-1 flex items-center gap-1.5">
                      ${isEditing ? `
                        <input id="group-rename-input-${this._escapeHtml(grp.id)}" type="text" value="${this._escapeHtml(grp.name)}"
                          onclick="event.stopPropagation()"
                          onkeydown="if(event.key==='Enter'){groupManager.saveRenameGroup('${this._escapeHtml(grp.id)}', event);} else if(event.key==='Escape'){groupManager.cancelRenameGroup(event);}"
                          class="min-w-0 flex-1 px-2 py-1 rounded-lg border text-xs font-black focus:outline-none ${isOAA ? 'bg-[#12050c] border-amber-400 text-white' : 'bg-white border-pink-400 text-slate-900'}">
                        <button type="button" onclick="groupManager.saveRenameGroup('${this._escapeHtml(grp.id)}', event)" class="px-2 py-1 rounded-lg text-xs font-black bg-emerald-600 text-white cursor-pointer shrink-0">✓</button>
                        <button type="button" onclick="groupManager.cancelRenameGroup(event)" class="px-2 py-1 rounded-lg text-xs font-black bg-slate-500 text-white cursor-pointer shrink-0">✕</button>
                      ` : `
                        <span class="text-sm sm:text-base font-black truncate ${isOAA ? 'text-white' : 'text-slate-900'}">${this._escapeHtml(grp.name)}</span>
                        <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-black whitespace-nowrap shrink-0 ${isOAA ? 'bg-black/40 text-amber-300 border border-amber-500/35' : 'bg-pink-100 text-pink-800'}">${grp.members.length}人</span>
                        ${isActive ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-black whitespace-nowrap shrink-0 ${isOAA ? 'bg-amber-400 text-black' : 'bg-pink-600 text-white'}">編輯中</span>` : ''}
                      `}
                    </div>
                    ${!isEditing ? `
                      <div class="flex items-center gap-1 shrink-0">
                        <button type="button" onclick="groupManager.startRenameGroup('${this._escapeHtml(grp.id)}', event)" class="w-7 h-7 rounded-lg border flex items-center justify-center text-xs cursor-pointer ${isOAA ? 'border-amber-500/35 bg-black/30 text-amber-200 hover:bg-black/60' : 'border-pink-200 bg-pink-50 text-pink-700 hover:bg-pink-100'}" title="修改組名">✏️</button>
                        <button type="button" onclick="groupManager.deleteGroup('${this._escapeHtml(classId)}', '${this._escapeHtml(grp.id)}', event)" class="w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-black cursor-pointer ${isOAA ? 'border-rose-500/35 bg-rose-950/60 text-rose-300 hover:bg-rose-900' : 'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100'}" title="刪除此組">✕</button>
                      </div>
                    ` : ''}
                  </div>

                  <div class="flex flex-wrap gap-1.5 min-h-[36px]">
                    ${memberChips || `<span class="text-xs opacity-60 font-medium">點擊此組後，再點下方學生即可加入</span>`}
                  </div>
                </div>

                <div class="pt-2 border-t ${isOAA ? 'border-white/10' : 'border-pink-100'} flex items-center justify-end">
                  <button type="button" onclick="groupManager.jumpToMatrixWithGroup('${this._escapeHtml(classId)}', '${this._escapeHtml(grp.id)}', event)"
                    ${grp.members.length === 0 ? 'disabled' : ''}
                    class="min-h-[32px] px-3 py-1 rounded-xl text-xs font-black transition cursor-pointer whitespace-nowrap ${grp.members.length === 0 ? 'opacity-40 cursor-not-allowed' : ''} ${isOAA ? 'bg-amber-500/20 border border-amber-400/60 text-amber-200 hover:bg-amber-500/35' : 'bg-pink-50 border border-pink-300 text-pink-700 hover:bg-pink-100'}">
                    🎯 選此組去記點
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}

      <!-- Quick Tap-to-Assign Student Pool -->
      <div class="rounded-3xl p-3.5 sm:p-5 border shadow-sm ${isOAA ? 'bg-[#220d18] border-amber-500/40 text-white' : 'glass-card border-pink-200 bg-white text-slate-900'}">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b ${isOAA ? 'border-amber-500/25' : 'border-pink-100'}">
          <div class="min-w-0">
            <h3 class="text-sm sm:text-base font-black ${isOAA ? 'text-amber-200' : 'text-slate-900'} flex flex-wrap items-center gap-2">
              <span>👥 全班學生快速分派</span>
              ${activeGroup ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-black ${isOAA ? 'bg-amber-400 text-black' : 'bg-pink-600 text-white'}">目標組別：${this._escapeHtml(activeGroup.name)}</span>` : ''}
            </h3>
            <p class="text-xs ${isOAA ? 'text-amber-200/70' : 'text-slate-500'} font-medium mt-0.5">
              點擊學生按鈕即可加入或移出上方「編輯中」的組別（未分組 ${unassignedStudents.length} 人）
            </p>
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5 sm:gap-2">
          ${[...unassignedStudents, ...students.filter(s => studentGroupMap[Number(s.seatNo)])].map(s => {
            const st = studentMap[Number(s.seatNo)];
            const curGrp = studentGroupMap[Number(s.seatNo)];
            const inActive = Boolean(activeGroup && curGrp && curGrp.id === activeGroup.id);
            const pillCls = inActive
              ? (isOAA ? 'bg-amber-500 text-black border-amber-300 font-black' : 'bg-pink-600 text-white border-pink-700 font-black')
              : !curGrp
              ? (isOAA ? 'bg-[#170610] border-dashed border-amber-400/60 text-amber-200 hover:bg-[#2a0e1e]' : 'bg-amber-50/70 border-dashed border-amber-400 text-amber-900 hover:bg-amber-100')
              : (isOAA ? 'bg-black/35 border-white/15 text-slate-300 hover:border-amber-400/50' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-pink-50');
            return `
              <button type="button" onclick="groupManager.assignStudentToActiveGroup('${this._escapeHtml(classId)}', ${st.seatNo})"
                class="min-h-[36px] px-2.5 py-1 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${pillCls}">
                <span class="font-mono text-[11px] opacity-80">${String(st.seatNo).padStart(2, '0')}</span>
                <span>${this._escapeHtml(st.cleanName)}</span>
                <span class="text-[10px] px-1.5 py-0.2 rounded-md ${inActive ? 'bg-black/20 text-inherit' : (isOAA ? 'bg-black/40 text-amber-300/80' : 'bg-white/80 text-slate-500 border border-slate-200/70')}">
                  ${curGrp ? this._escapeHtml(curGrp.name) : '未分組'}
                </span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();
  }
}

window.groupManager = new GroupManager(window.appStore);
