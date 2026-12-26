import { useParams } from "react-router";
import Divider from "@/components/custom/Divider";
import DesignHero from "@/components/custom/design/DesignHero";
import DesignFlows from "@/components/custom/design/DesignFlows";
import DesignPalette from "@/components/custom/design/DesignPalette";
import CaseStudyOverview from "@/components/custom/case_study/CaseStudyOverview";
import CaseStudyGallery from "@/components/custom/case_study/CaseStudyGallery";
import { getDesignCaseStudy } from "@/data/designCaseStudies";
import NotFound from "@/pages/not_found";

export default function DesignCaseStudy() {
  const { slug } = useParams();
  const study = slug ? getDesignCaseStudy(slug) : undefined;

  if (!study) return <NotFound />;

  return (
    <div className="flex flex-col w-full min-h-screen">
      <div className="md:h-20 h-28" />
      <Divider />

      <div className="flex flex-col w-full border-x border-gray-100 dark:border-zinc-900">
        <DesignHero study={study} />
        <Divider />
        <CaseStudyOverview study={study} />
        <Divider />
        <DesignFlows study={study} />
        <Divider />
        <DesignPalette study={study} />
        <Divider />
        <CaseStudyGallery study={study} />
      </div>

      <Divider />
    </div>
  );
}
