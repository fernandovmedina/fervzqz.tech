import ActivityFeed from "@/components/ActivityFeed";
import SectionHeading from "@/components/SectionHeading";
import { getActivity } from "@/lib/activity";

export default async function Activity() {
  const items = await getActivity({ next: { revalidate: 60 } });

  return (
    <section id="activity" className="w-full pb-24 md:pb-32">
      <SectionHeading
        eyebrow="What I'm Working On"
        title="Recent Activity"
        subtitle="Commits and pull requests, straight from GitHub. Work in private repositories shows up without details."
      />
      <div className="max-w-3xl mx-auto px-5 md:px-8" data-reveal="up">
        <ActivityFeed initial={items} />
      </div>
    </section>
  );
}
