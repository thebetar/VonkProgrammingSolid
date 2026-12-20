export const content = () => (
  <>
    <p>
      <img
        src="/assets/images/blogs/learning-languages/workflow.webp"
        alt="My language learning workflow: a one hour lesson, recorded with OBS, transcribed locally with Whisper and summarised by Claude, after which I practise with a quiz in a Claude artifact and ask Claude questions, then repeat with the next lesson"
        width="1600"
        height="560"
        fetchpriority="high"
      />
    </p>

    <h2 id="one-hour-a-week">One hour a week does not get me far</h2>
    <p>
      I am learning Polish. Before, I had three hours of lessons per week,
      and now I have one hour per week. That is a big difference: with one
      hour a week I just do not make a lot of progress. So I built a small
      workflow with AI around the lesson. The hour I have now is a private
      lesson that I do on{" "}
      <a href="https://www.italki.com/" target="_blank">
        italki
      </a>
      . The AI does not replace that lesson, the lesson with my teacher is
      still the core. But it turns that single
      hour into something that feels like a course of three hours a week
      again.
    </p>

    <h2 id="the-workflow">The workflow</h2>
    <ol>
      <li>
        <strong>Record the lesson.</strong> I record the whole hour with{" "}
        <a href="https://obsproject.com/" target="_blank">
          OBS
        </a>
        , so I have the audio and the video. I do not use the video yet, but
        I keep it. AI gets better every day, and the more data I have, the
        more I can do with it later.
      </li>
      <li>
        <strong>Transcribe it locally.</strong> I run a local transcription
        model on my laptop. I use Whisper, the open source speech recognition
        model from OpenAI. The big advantage is that it is not another cost.
        Whisper is already very good when you run it locally, it just takes a
        while, and that is fine for me.
      </li>
      <li>
        <strong>Let Claude summarise it.</strong> I give the transcript to
        Claude and ask for lesson notes: the grammar rules we went through,
        the new vocabulary and the mistakes I made during the lesson. Here I
        do use the Claude models. Local models get better every day, but I
        prefer that little bit of extra intelligence, because it makes the
        quality of my lessons higher.
      </li>
      <li>
        <strong>Generate a quiz.</strong> From those notes Claude makes a quiz
        with fill-in-the-gap and vocabulary questions.
      </li>
      <li>
        <strong>Ask questions.</strong> Whenever something is unclear I just
        ask Claude, with the lesson notes as context.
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

    <h2 id="tweaking-the-quiz">Tweaking the quiz</h2>
    <p>
      The nice thing is that I can ask Claude how the questions should be
      formatted. For the vocabulary questions, for instance, I asked it to
      also show the explanation of the words that are not the right answer.
      That way I learn the meaning of those words as well, so I memorize even
      more from a single question. And when I get something wrong and I do
      not understand why, I can just keep asking about it. Because of that I
      can tweak the quiz a little bit every day, until it has the perfect
      form for me.
    </p>

    <h2 id="asking-questions">Asking questions and getting things explained</h2>
    <p>
      The quiz is only one part. I also use Claude to simply ask questions
      and to have things explained to me, and I focus on the things I
      struggle with. A good example is words I have a hard time remembering. I can
      keep asking about the same word, let Claude explain it in a different
      way or practise it until it sticks. The same goes for grammar. If a
      rule is not clear after the lesson, I can let it be explained again,
      as often as I need, with examples from my own lesson.
    </p>
    <p>
      This is a big difference with the group lessons I had before. In a
      group the pace is set for everyone, so there is little time to spend
      on the things that you personally struggle with. Everyone has a
      different native language, so everyone finds different parts of a new
      language difficult. And it is easy to get away with it: you can miss a certain topic and still understand enough
      to pass the test at the end of the semester. After that you move on
      and never go back to it, so those gaps never get filled in.
    </p>
    <p>
      Now it is like having my own private tutor who has endless time for
      me. I can ask to go back to something as often as I want, and have it
      explained better and better until I really get it. And the lesson I do
      have, with italki, is a private lesson as well, so I decide what we
      spend the time on there too.
    </p>

    <h2 id="the-one-gap">The one gap: speaking</h2>
    <p>
      The strongest point of this way of learning is that the lesson of one
      hour a week shows me what to learn. It gives me a good track, and it
      helps me to focus on the things that I do not understand yet, while
      the AI helps me to go deeper into them.
    </p>
    <p>
      The one gap I still see is speaking. I do not have anyone to talk to
      for more than that one hour a week. In the lessons I had before I was
      forced to speak. That can be uncomfortable, but it is also an
      important part of learning a language, and it is the part that this
      workflow does not give me yet.
    </p>

    <h2 id="conclusion">Conclusion</h2>
    <p>
      The recording, the local transcription and the notes from Claude take
      very little effort once they are set up. With the quiz and the
      questions on top, one hour of lessons a week gets me much closer to the
      progress I had with three hours, and the time is spent on exactly the
      words and rules that I find hard. The same workflow should work for any
      language you take lessons in. Do you use AI for learning a language as
      well? I would love to hear how you do it. Want to read more blogs like
      this? Subscribe below and you will get a message when a new one comes
      out.
    </p>
    <p>
      Dziękuję za przeczytanie i do zobaczenia! (Thanks for reading and see
      you soon!)
    </p>
  </>
);
