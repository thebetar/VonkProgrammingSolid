export const content = () => (
  <>
    <p>
      <img
        src="/assets/images/blogs/learning-languages/workflow.webp"
        alt="My language learning workflow: a one hour lesson, recorded, transcribed locally with Whisper, summarised by Claude and turned into a quiz in a Claude artifact, after which the cycle repeats with the next lesson"
        width="1600"
        height="560"
        fetchpriority="high"
      />
    </p>

    <h2 id="one-hour-a-week">One hour a week is not much</h2>
    <p>
      I am learning Polish with a lesson of one hour per week. That is great,
      but an hour a week goes by fast, and by the time the next lesson comes
      I have forgotten half of what I learned. The lesson itself is not the
      problem, what happens after it is. So I built a small workflow with AI
      that turns every lesson into notes and a quiz, so I can practise what
      we just did while it is still fresh.
    </p>

    <h2 id="the-workflow">The workflow</h2>
    <ol>
      <li>
        <strong>Record the lesson.</strong> I record the whole hour as an
        audio file.
      </li>
      <li>
        <strong>Transcribe it locally.</strong> I run a local transcription
        model on my laptop. I use Whisper, the open source speech recognition
        model from OpenAI. Because it runs locally, the recording of my
        teacher and me never has to be uploaded anywhere.
      </li>
      <li>
        <strong>Let Claude summarise it.</strong> I give the transcript to
        Claude and ask for lesson notes: the grammar rules we went through,
        the new vocabulary and the mistakes I made during the lesson.
      </li>
      <li>
        <strong>Generate a quiz.</strong> From those notes Claude makes a quiz
        with fill-in-the-gap and vocabulary questions.
      </li>
    </ol>

    <h2 id="the-quiz-as-an-artifact">The quiz as an artifact</h2>
    <p>
      The part I like most is where the quiz ends up: in a Claude artifact.
      An artifact is a small web page that Claude builds and keeps for you,
      so the quiz is not just text in a chat but something I can open
      whenever I want and practise with.
    </p>

    <p>
      <img
        src="/assets/images/blogs/learning-languages/quiz-artifact.webp"
        alt="The quiz artifact for the lesson of 12 December, showing a score of 0 out of 38, the first section on adjectives and adverbs and the first questions with three answer options each"
        width="940"
        height="744"
        loading="lazy"
        decoding="async"
      />
    </p>
    <blockquote>
      <p>The quiz artifact for one lesson, with a section per topic</p>
    </blockquote>

    <p>
      There is one quiz per lesson, split into sections per topic, like
      &quot;Adjective or adverb?&quot;. You pick an answer and right away get
      an explanation of why it is right or wrong, and every section keeps its
      own score. The first quiz I made had 38 questions. Because the notes
      contain the mistakes I made in the lesson, a number of the questions
      go straight at those, which is exactly the practice I need. If I want
      more, I can ask for six extra questions that focus on what I got wrong.
    </p>

    <h2 id="why-it-works-for-me">Why it works for me</h2>
    <p>
      The lesson stays the important part, the AI only takes care of the
      work around it. I no longer have to write down everything during the
      lesson, because the whole hour is in the transcript, so I can pay
      attention to the conversation. And instead of rereading notes, which I
      find boring, I practise with questions about my own mistakes, which
      works a lot better for me.
    </p>

    <h2 id="conclusion">Conclusion</h2>
    <p>
      The recording, the local transcription and the notes and quiz from
      Claude together take very little effort once they are set up, and
      they make one hour a week go a lot further. The same workflow should
      work for any language you take lessons in. Do you use AI for learning
      a language as well? I would love to hear how you do it. Want to read
      more blogs like this? Subscribe below and you will get a message when
      a new one comes out.
    </p>
  </>
);
