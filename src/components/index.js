import Vue from 'vue';
import zButton from './z-button';
import zCarousel from './z-carousel';
import zCarouselItem from './z-carousel-item';
import zDatetimepicker from './z-datetimepicker';
import zInfinitescroll from './z-infinitescroll';
import zRate from './z-rate';
import zTab from './z-tab/z-tab';
import zBacktop from './z-backtop';
import zToast from './z-toast';
import zModal from './z-modal';
import zProgress from './z-progress'
import zSelect from './z-select/z-select'
import zSelectOption from './z-select/z-option'
import zCascader from './z-cascader'
import zCascaderItem from './z-cascader-item'
import zRow from './layout/z-row'
import zCol from './layout/z-col'
import zTabHead from './z-tab/z-tab-head'
import zTabItem from './z-tab/z-tab-item'
import zTabBody from './z-tab/z-tab-body'
import zTabPanel from './z-tab/z-tab-panel'
import zSteps from './z-steps'
import zStep from './z-step'
import zCard from './z-card'
import zMagnifying from './z-magnifying'




const Components = {
  'z-button': zButton,
  'z-carousel': zCarousel,
  'z-datetimepicker': zDatetimepicker,
  'z-infinitescroll': zInfinitescroll,
  'z-rate': zRate,
  'z-tab': zTab,
  'z-backtop': zBacktop,
  'z-progress': zProgress,
  'z-carousel-item': zCarouselItem,
  'z-cascader': zCascader,
  'z-cascader-item': zCascaderItem,
  'z-select-option': zSelectOption,
  'z-row': zRow,
  'z-col': zCol
}

// 判断是否是直接引入文件
if (typeof window !== 'undefined' && window.Vue) {
  install(window.Vue)
}

const install = function (vue) {
  if(install.installed) return;
  var toast;
  Vue.prototype.$toast = (option) => {
    var Constructor = Vue.extend(zToast);
    if(toast) toast.close();
    toast = new Constructor({propsData:option});
    toast.$mount();
    document.body.appendChild(toast.$el)
  }
  var jsonOption;
  var modal;
  Vue.prototype.$modal = (option) => {
    if(jsonOption !== JSON.stringify(option)) {
      const Constructor = Vue.extend(zModal)
      modal = new Constructor({propsData:option});
      modal.$mount();
      document.body.appendChild(modal.$el);
    }
    modal.visable = true;
    jsonOption = JSON.stringify(option);
  }

  
  Object.keys(Components).forEach(name => {
    vue.component(name,Components[name])
  })
}

// 命名导出，供按需引入：import { zButton } from 'zheng-ui'
export {
  install,
  zButton,
  zCarousel,
  zCarouselItem,
  zCascader,
  zCascaderItem,
  zDatetimepicker,
  zInfinitescroll,
  zRate,
  zTab,
  zTabHead,
  zTabItem,
  zTabBody,
  zTabPanel,
  zBacktop,
  zProgress,
  zRow,
  zCol,
  zSelect,
  zSelectOption,
  zSteps,
  zStep,
  zCard,
  zMagnifying,
  zToast,
  zModal
}

export default {
  install,
  zButton,
  zCarousel,
  zDatetimepicker,
  zInfinitescroll,
  zRate,
  zBacktop,
  zProgress,
  zSelect,
  zCarouselItem,
  zCascaderItem,
  zSelectOption,
  zRow,
  zCol
}