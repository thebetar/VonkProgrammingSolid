export const content = () => (
  <>
    <p>
      <img
        src="/assets/images/blogs/learning-languages/workflow.webp"
        alt="My language learning workflow: a one hour lesson, recorded with OBS, transcribed locally with Whisper and summarised by Claude, after which I play the lesson as a game in a Claude artifact and ask Claude questions, then repeat with the next lesson"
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
        <strong>Turn it into a game.</strong> From those notes Claude makes the
        next town in my language game, with the grammar, the vocabulary and
        the mistakes of that lesson.
      </li>
      <li>
        <strong>Ask questions.</strong> Whenever something is unclear I just
        ask Claude, with the lesson notes as context.
      </li>
    </ol>

    <h2 id="from-a-quiz-to-a-game">From a quiz to a game</h2>
    <p>
      I started with a quiz. Claude turned the notes of a lesson into
      questions and put them in an artifact, a small web page that Claude
      builds and keeps for you. By now I have pivoted from that quiz to a
      game, called Polyglot Express. It is still an artifact, so I can open
      it whenever I want and practise with it.
    </p>
    <p>
      In the game you travel by train, and every town is a lesson. My lesson
      of 12 December, for instance, is Zakopane, with the Tatra mountains in
      the background. A town has a number of stations with one topic each.
      They are named after real stations, stops or streets, and at the last
      one there is a boss who asks questions about the whole lesson.
    </p>

    <p>
      <img
        src="/assets/images/blogs/learning-languages/game-map.webp"
        alt="Pixel art map of the town Zakopane in the snow, with six train stops along a winding track, from Lasek to Poronin, a small steam train waiting at stop four, Szaflary Wieś, and a snowman as the boss at the last stop, Zakopane"
        width="1280"
        height="860"
        loading="lazy"
        decoding="async"
      />
    </p>
    <blockquote>
      <p>The lesson of 12 December as a town, with a station per topic</p>
    </blockquote>

    <h2 id="what-a-station-looks-like">What a station looks like</h2>
    <p>
      Duolingo only teaches me vocabulary, and I want to understand the
      grammar as well. So every station starts with a short talk by Żubrek,
      a young bison who runs the train. He explains the rule step by step,
      with a table and some examples, and only then do the questions come.
      The text rolls out with the little speaking sounds that old games
      used to have. Right after each answer I
      see why it is right or wrong, together with the meaning of the words
      that were not the right answer. That way I learn those words as well,
      so I memorize even more from a single question.
    </p>

    <p>
      <img
        src="/assets/images/blogs/learning-languages/game-stations.webp"
        alt="Three phone screens of the game: Żubrek the bison explaining how to compare adverbs in Polish, a wrong answer with the explanation and the meaning of all three options, and a boss fight against a green dragon in Kraków"
        width="1600"
        height="1108"
        loading="lazy"
        decoding="async"
      />
    </p>
    <blockquote>
      <p>First the rule, then the questions, and the boss at the end</p>
    </blockquote>

    <p>
      Because the notes contain the mistakes I made in the lesson, a number
      of the questions go straight at those, which is exactly the practice I
      need. And a question that I get wrong comes back later on. Along the
      way Żubrek gives a hint when I am stuck. When a station is done, he
      drives to the next stop on the map, and after the boss he takes the
      train to the next town. There is also a soft song in the background in
      the style of Polish folk music, which gets more exciting when you
      fight a boss.
    </p>

    <p>
      <img
        src="/assets/images/blogs/learning-languages/game-ride.webp"
        alt="Żubrek the bison in the open carriage of a steam train, coming out of a tunnel at the station of Warszawa"
        width="1280"
        height="640"
        loading="lazy"
        decoding="async"
      />
    </p>
    <blockquote>
      <p>Out of the tunnel, into the next town</p>
    </blockquote>

    <h2 id="editing-the-game">Editing the game through Claude</h2>
    <p>
      The nice thing is that I can easily edit the game through Claude. I
      just describe what I want to change, and Claude changes the code, tests
      it and updates the artifact. That is how the towns started to look like
      the real places, and why every station now ends with the whistle of a
      steam train. A new lesson works in the same way: I give Claude the
      notes, and it makes the next town. And when I get something wrong and I
      do not understand why, I can just keep asking about it.
    </p>
    <p>
      The game is not tied to Polish either. Every language has its own
      towns, its own animal and its own music. There is already a Dutch
      version for beginners, with seven towns from Delft to Amsterdam and an
      accordion in the background.
    </p>

    <h2 id="asking-questions">Asking questions and getting things explained</h2>
    <p>
      The game is only one part. I also use Claude to simply ask questions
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
      very little effort once they are set up. With the game and the
      questions on top, one hour of lessons a week gets me much closer to the
      progress I had with three hours, and the time is spent on exactly the
      words and rules that I find hard. The same workflow should work for any
      language you take lessons in. Do you use AI for learning a language as
      well? I would love to hear how you do it. Want to read more blogs like
      this? Subscribe below and you will get a message when a new one comes
      out.
    </p>
    <p>
      Are you interested in setting this up yourself? Send me an email at{" "}
      <a href="mailto:info@vonkprogramming.nl">info@vonkprogramming.nl</a>.
      I can help you with it, and I can potentially share some code with you
      as well.
    </p>
    <p>
      Dziękuję za przeczytanie i do zobaczenia! (Thanks for reading and see
      you soon!)
    </p>
  </>
);
