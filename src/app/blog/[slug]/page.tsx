import GuideDetailPage, {
  generateMetadata as generateGuideMetadata,
  generateStaticParams as generateGuideStaticParams,
} from '@/app/guides/[slug]/page';

export const generateStaticParams = generateGuideStaticParams;
export const generateMetadata = generateGuideMetadata;
export default GuideDetailPage;
