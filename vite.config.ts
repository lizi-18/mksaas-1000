import path from 'path';
import { defineConfig } from '@lark-apaas/coding-preset-vite-react';

// ---------------------------------------------------------------------------
// 平台注入的外部资源清理：
// 1. 移除构建产物 HTML 中由平台注入的飞书/字节统计脚本与外链（Slardar、APM 等）。
// 2. 在构建阶段把平台 AppContainer 里的 Watermark 组件替换为空实现，
//    从而移除首页右下角的“妙搭生成 / 豆包工作 AI 生成”水印及其加载的外部 Logo。
//
// 采用 Vite 虚拟模块（resolveId + load）而非直接修改 node_modules，
// 这样在 Vercel 上重新安装依赖后依旧生效，且不影响平台的鉴权/布局等其他能力。
// ---------------------------------------------------------------------------

const PLATFORM_ANALYTICS_HOSTS = [
  'lf3-short.ibytedapm.com',
  'sf3-scmcdn-cn.feishucdn.com',
  'lf3-cdn-tos.bytescm.com',
  'lf3-static.bytednsdoc.com',
  'zijieapi.com',
  'miaoda.feishu.cn',
];

// 匹配平台 client-toolkit 中 AppContainer 对 Watermark 的引用。
const WATERMARK_MODULE_ID = '\0golden-stalk-no-watermark';
const WATERMARK_DIR = 'components/AppContainer';

function stripExternalPlatformTags() {
  return {
    name: 'golden-stalk-strip-external-platform-tags',
    enforce: 'post' as const,
    transformIndexHtml(html: string) {
      return html
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (tag: string) => {
          if (PLATFORM_ANALYTICS_HOSTS.some((host) => tag.includes(host))) return '';
          if (/slardar/i.test(tag)) return '';
          return tag;
        })
        .replace(/<script\b[^>]*\bsrc=["']https?:\/\/[^"']+["'][^>]*>\s*<\/script>/gi, '')
        .replace(/<link\b[^>]*\bhref=["']https?:\/\/[^"']+["'][^>]*>/gi, '');
    },
  };
}

function neutralizePlatformWatermark() {
  const isWatermarkRequest = (source: string, importer?: string | null) => {
    if (!importer) return false;
    const normalized = importer.replace(/\\/g, '/');
    if (!normalized.includes(WATERMARK_DIR)) return false;
    return /(^|\/)Watermark(\.js)?$/.test(source);
  };

  return {
    name: 'golden-stalk-neutralize-platform-watermark',
    enforce: 'pre' as const,
    resolveId(source: string, importer?: string | null) {
      if (isWatermarkRequest(source, importer)) return WATERMARK_MODULE_ID;
      return null;
    },
    load(id: string) {
      if (id !== WATERMARK_MODULE_ID) return null;
      // 与真实 Watermark 模块的导出形状保持一致，避免具名导入报错。
      return [
        'const Noop = () => null;',
        'export default Noop;',
        'export const BrandLogo = Noop;',
        'export const CloseIcon = Noop;',
        'export const DoubaoCloseIcon = Noop;',
        'export const DownloadIcon = Noop;',
        'export const EfficiencyIcon = Noop;',
        'export const FeedbackIcon = Noop;',
        'export const MenuCard = Noop;',
        'export const MenuRow = Noop;',
        'export const Pill = Noop;',
        'export const ReportIcon = Noop;',
        'export const openReport = () => {};',
      ].join('\n');
    },
  };
}

export default defineConfig({
  plugins: [neutralizePlatformWatermark(), stripExternalPlatformTags()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'client/src'),
    },
  },
});
