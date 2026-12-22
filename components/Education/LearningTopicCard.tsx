import { toTestId } from "@/lib/testId";
import type { LearningTopic } from "@/types/learning-topic";

type LearningTopicCardProps = { topic: LearningTopic };

/** A learning topic with the recent courses taken in it */
const LearningTopicCard = ({ topic }: LearningTopicCardProps) => (
  <article data-testid={`learning-${toTestId(topic.title)}`} className="panel panel-probe rounded-2xl p-6">
    <h3 className="text-lg font-semibold">{topic.title}</h3>
    <ul className="mt-4 flex flex-col gap-3">
      {topic.courses.map((course) => (
        <li key={course.name} className="text-sm leading-5">
          {course.name}
          <span className="mt-1 block font-mono text-xs text-faint">{course.date}</span>
        </li>
      ))}
    </ul>
  </article>
);

export default LearningTopicCard;
