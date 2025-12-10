<!--
 * @Description: 单元标签
 * @Author: liangyongxiang
 * @Date: 2025-12-02 16:26:33
 * @LastEditors: liangyongxiang
 * @LastEditTime: 2025-12-05 14:11:13
-->
<template>
  <div class="unit-tag">
    <div class="left-main-tag">
      <div
        class="tag"
        :class="{ active: activeTag?.id === item.id }"
        v-for="item in props.unitList"
        :key="item.id"
        @click="tagClick(item)"
      >
        {{ item.name }}
      </div>
    </div>
    <div class="right-dynamic-tag" ref="rightDynamicTagRef">
      <!-- <div class="tag-box" ref="tagBoxRef"> -->
      <swiper
        class="dynamic-swiper"
        slides-per-view="auto"
        :space-between="2"
        :pagination="{ clickable: true }"
        :navigation="navigation"
        :modules="modules"
        :resistance-ratio="0"
        @swiper="onSwiper"
        @slideChange="onSlideChange"
      >
        <swiper-slide class="tag-box" v-for="item in dynamicTag" :key="item.id">
          <div
            class="tag dynamic-tag"
            :class="{ active: activeTag?.id === item.id }"
            @click="tagClick(item)"
          >
            {{ item.name }}
          </div>
        </swiper-slide>
      </swiper>
      <div v-show="!isStart" class="more button-prev">
        <el-icon @click="prevEl"><DArrowLeft /></el-icon>
      </div>
      <div v-show="!isEnd" class="more button-next">
        <el-icon @click="nextEl"><DArrowRight /></el-icon>
      </div>
    </div>
    <!-- <div class="tag-box" ref="tagBoxRef">
        <div
          class="tag dynamic-tag"
          :class="{ active: activeTag?.id === item.id }"
          v-for="item in props.dynamicTag"
          :key="item.id"
          @click="tagClick(item)"
        >
          {{ item.name }}
        </div>
      </div> -->
    <!-- </div> -->
    <!-- :navigation="true" -->
  </div>
</template>
<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Navigation, Pagination, A11y } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/autoplay'
import { DArrowRight, DArrowLeft } from '@element-plus/icons-vue'
import { ref, defineProps, withDefaults, onMounted, computed } from 'vue'
interface UnitItem {
  id: number
  name: string
}
const props = withDefaults(defineProps<{ unitList?: UnitItem[]; dynamicTag?: UnitItem[] }>(), {
  unitList: () => [
    {
      id: 1,
      name: '作战供水',
    },
    {
      id: 2,
      name: '登高照明',
    },
    {
      id: 3,
      name: '破拆排烟',
    },
  ],
  dynamicTag: () => [
    {
      id: 4,
      name: '供水供液',
    },
    {
      id: 5,
      name: '应急通信',
    },
    {
      id: 6,
      name: '化工处置',
    },
    {
      id: 7,
      name: '侦察搜救',
    },
    {
      id: 8,
      name: '侦察搜救',
    },
    {
      id: 9,
      name: '侦察搜救',
    },
    {
      id: 10,
      name: '侦察搜救',
    },
    {
      id: 11,
      name: '侦察搜救',
    },
    {
      id: 12,
      name: '侦察搜救',
    },
    {
      id: 13,
      name: '侦察搜救',
    },
  ],
})

const rightDynamicTagRef = ref<HTMLElement>()
const tagBoxRef = ref<HTMLElement>()
// const showMore = computed(() => {
//   const rightWidth = rightDynamicTagRef.value?.clientWidth ?? 0
//   const boxWidth = tagBoxRef.value?.clientWidth ?? 0
//   return rightWidth <= boxWidth + 50
// })
const isStart = ref(true) // 是否滑动到最左边
const isEnd = ref(true) // 是否滑动到最右边

const activeTag = ref<UnitItem>() // 当前点击的标签

const tagClick = (item: UnitItem) => {
  console.log(item)
  activeTag.value = item
}

const onSwiper = (swiper) => {
  console.log(swiper)
  if (swiper.slides.length - 1 === swiper.activeIndex) {
    console.log('swiper is end')
  }
}
const onSlideChange = (swiper) => {
  console.log('slide change', swiper)
  if (swiper.isBeginning) {
    isStart.value = true
  } else {
    isStart.value = false
  }
  if (swiper.isEnd) {
    isEnd.value = true
  } else {
    isEnd.value = false
  }
}
const modules = [Autoplay, Pagination, Navigation, A11y]
const navigation = ref({
  nextEl: '.button-next',
  prevEl: '.button-prev',
})
const prevEl = () => {
  // console.log('上一张' + index + item)
}
const nextEl = () => {
  // console.log('下一张')
}

const getSwiperSlides = (): number => {
  const eleArr = document.getElementsByClassName('swiper-slide')
  if (eleArr && eleArr.length > 0 && eleArr[0]) {
    return eleArr[0].clientWidth * eleArr.length
  }
  return 0
}

onMounted(() => {
  // console.log(rightDynamicTagRef.value?.clientWidth)
  // console.log(tagBoxRef.value?.clientWidth)
  // console.log(getSwiperSlides())
  // console.log(document.getElementsByClassName('swiper-wrapper')[0]?.clientWidth)
  if (rightDynamicTagRef.value && getSwiperSlides() > rightDynamicTagRef.value.clientWidth - 50) {
    isEnd.value = false
  }
  activeTag.value = props.unitList[0]
})

// 暴露出去属性
defineExpose({
  activeTag,
})
</script>
<style lang="scss" scoped>
.unit-tag {
  display: flex;
  width: 100%;
  height: 50px;
  padding: 5px 0;
  align-items: center;
  position: relative;
  .tag {
    height: 40px;
    line-height: 40px;
    margin-right: 5px;
    border: 1px solid #ccc;
    padding: 0 5px;
    text-align: center;
    user-select: none;
    cursor: pointer;
    &.active {
      background: #6f5631;
      color: #fff;
    }
  }
  .left-main-tag {
    display: flex;
    padding-right: 15px;
    border-right: 1px solid #ccc;
    .tag {
      // flex-grow: 1;
      min-width: 100px; /* 最小宽度 */
    }
  }

  .right-dynamic-tag {
    // display: flex;
    height: 32px;
    flex: 1;
    align-items: center;
    position: relative;
    overflow: hidden;

    .dynamic-swiper {
      margin: 0 25px;
      .tag-box {
        width: 100px !important;
        flex-shrink: 0; /* 防止 slide 被压缩 */
      }
      .dynamic-tag {
        height: 32px;
        line-height: 30px;
      }
    }
    .tag-box {
      // display: flex;
      .dynamic-tag {
        height: 32px;
        line-height: 30px;
      }
    }
    .more {
      width: 25px;
      text-align: center;
      position: absolute;
      right: 0;
      &:hover {
        cursor: pointer;
        color: #409eff;
      }
      &.button-prev {
        left: 0;
        top: 5px;
      }
      &.button-next {
        right: 0;
        top: 5px;
      }
    }
  }
  :deep(.swiper-slide) {
    // width: 100%;
    min-width: 100px;
  }
}
</style>
