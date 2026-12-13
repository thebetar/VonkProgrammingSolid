export const content = () => (
  <>
    <p>
      <img
        src="/assets/images/blogs/christmas-show/christmas-show.webp"
        alt="An Arduino Uno with six coloured LEDs, three beepers for melody, harmony and bass, a small OLED screen saying Wesołych Świąt and a button for the next song"
        width="1600"
        height="900"
        fetchpriority="high"
      />
    </p>

    <h2 id="a-yearly-christmas-project">A yearly Christmas project</h2>
    <p>
      I have been playing around with microcontrollers for quite a while now
      (I wrote about it in my blog about{" "}
      <a href="/blogs/iot-hobby" target="_self">
        IoT as a hobby
      </a>
      ), and every year around Christmas I take the time for a small project
      with them. Last Christmas this was a{" "}
      <a href="https://github.com/thebetar/ArduinoChristmas" target="_blank">
        Christmas tree
      </a>{" "}
      with blinking lights that played a random Christmas song every hour.
      This year I built a Christmas show on an Arduino Uno: six LEDs that
      blink along with the music, three beepers that play Christmas songs in
      three voices, a small screen with Christmas wishes in English, Polish
      and Dutch and a button to start the next song.
    </p>
    <p>
      But the show itself is not what made this year special. This time I
      built it together with Claude, and that made the whole thing super easy
      and a lot of fun.
    </p>

    <h2 id="how-i-built-it-this-year">How I built it this year</h2>

    <p>
      <img
        src="/assets/images/blogs/christmas-show/workflow.webp"
        alt="The idea by me, the diagram drawn by the agent, the wiring done by me, the code written, compiled and uploaded by the agent, and the show tested by me"
        width="1600"
        height="540"
        loading="lazy"
        decoding="async"
      />
    </p>
    <blockquote>
      <p>I came up with the ideas and did the wiring, the agent did the rest</p>
    </blockquote>

    <p>
      I started by giving a Claude agent the list of components I wanted to
      use: an Arduino Uno, six LEDs, three buzzers, a button, a small OLED
      screen and a breadboard with some resistors and wires. From that it
      worked out which part should go on which pin and drew the wiring
      diagram for me.
    </p>

    <p>
      <img
        src="/assets/images/blogs/christmas-show/wiring-diagram.webp"
        alt="Wiring diagram: D2 to D7 to six LEDs through 220 ohm resistors, D8 to the button, D9 to D11 to three buzzers through 100 ohm resistors, A4 and A5 to the OLED screen, everything to a shared ground rail"
        width="1285"
        height="1426"
        loading="lazy"
        decoding="async"
      />
    </p>
    <blockquote>
      <p>The wiring diagram that the agent drew for me</p>
    </blockquote>

    <p>
      With the diagram next to me I connected everything on the breadboard,
      and the agent helped with tips along the way, like which leg of an LED
      goes to the pin. Then I gave it access to my Arduino. With{" "}
      <a href="https://arduino.github.io/arduino-cli/" target="_blank">
        arduino-cli
      </a>{" "}
      it can compile the code and upload it to the board by itself, so from
      then on it wrote all the code.
    </p>
    <p>
      This made building the show feel more like having a conversation than
      programming. The creative part, imagining what I wanted the show to do,
      was still mine, and the agent turned it into code. The first version played &quot;Jingle Bells&quot; with
      some light effects and messages. Then I just came up with new ideas:
      three more songs, more messages and lights that follow the notes of the
      music. The agent wrote and uploaded the code, I listened and looked,
      and came up with the next idea. The results were quite good, and the
      next step is a 3D printed case for it, for which Claude also made the
      3D model.
    </p>

    <h2 id="learning-by-asking-questions">Learning by asking questions</h2>
    <p>
      What I enjoyed most was that I could ask questions about everything.
      When I followed a tutorial in the past, I just picked the resistor that
      the tutorial recommended. It worked, so I never really knew why it had
      to be that one. This time I simply asked the agent how a resistor is
      chosen exactly, and got an explanation for my own circuit. The same
      went for all the other small things I would normally just copy. Every
      answer was about my own project, which makes it a lot easier to
      remember than an explanation in a tutorial.
    </p>

    <h2 id="conclusion">Conclusion</h2>
    <p>
      Building the show this way was a lot of fun and very easy. I could
      spend my time on the fun parts, coming up with ideas,
      putting it together and seeing and hearing the result, while the agent
      took care of the code and answered every question I had.
    </p>
    <p>
      I think this means anyone can now build projects like this, even
      without any experience in programming or electronics. The parts are
      cheap, you can find all of them at a Dutch shop like{" "}
      <a href="https://www.tinytronics.nl/en" target="_blank">
        TinyTronics
      </a>
      , and you learn a lot more than when you only follow instructions.
      So why not make it your own Christmas project this year? All the code
      and the wiring diagram are on{" "}
      <a
        href="https://github.com/thebetar/ArduinoChristmas2026"
        target="_blank"
      >
        GitHub
      </a>
      , so you can build the same show or give it to your own agent as a
      starting point.
    </p>
    <p>
      Merry Christmas, Wesołych Świąt and Vrolijk kerstfeest! Want to read
      more blogs like this? Subscribe below and you will get a message when a
      new one comes out.
    </p>
  </>
);
