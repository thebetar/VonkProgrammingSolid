import Code from '@/components/blogs/Code';
import Note from '@/components/blogs/Note';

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

    <p>
      I have been playing around with microcontrollers for quite a while now
      (I wrote about it in my blog about{" "}
      <a href="/blogs/iot-hobby" target="_self">
        IoT as a hobby
      </a>
      ), and every year around Christmas I take the time for a small
      Christmas project with them. Last Christmas this was a{" "}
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
      But the show itself is not what this blog is about. This year I built
      it together with Claude, and that made the whole thing super easy and a
      lot of fun. I could just come up with new ideas and the agent wrote the
      code, helped me connect the components and answered all the questions
      I had along the way. I think this means that anyone can now build fun
      projects like this and learn a lot about electronics while doing it.
    </p>

    <h2 id="building-it-together">Building it together</h2>
    <p>
      In my blog about{" "}
      <a href="/blogs/agentic-coding" target="_self">
        agentic coding
      </a>{" "}
      I wrote about AI agents as a new layer of abstraction, where you
      describe what you want and the agent does the typing. I was curious how
      well this would work for hardware, where the code has to run on a real
      board with real wires attached to it. The way of working ended up
      looking like this:
    </p>

    <p>
      <img
        src="/assets/images/blogs/christmas-show/workflow.webp"
        alt="The parts chosen by me, the diagram drawn by the agent, the wiring done by me, the code written, compiled and uploaded by the agent, and the show tested by me"
        width="1600"
        height="540"
        loading="lazy"
        decoding="async"
      />
    </p>
    <blockquote>
      <p>I did the parts that need hands, the agent did the rest</p>
    </blockquote>

    <p>
      I started by giving the agent the list of components I wanted to use:
      an Arduino Uno, six LEDs, three passive buzzers, a push button, a small
      OLED screen and a breadboard with some resistors and wires. From that
      it worked out which part should go on which pin and drew the wiring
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
      With the diagram next to me I put everything on the breadboard. This
      is the part an agent cannot do for you, but it did help a lot. Along
      with the diagram it wrote down practical tips, like which leg of an LED
      goes to the pin and how to check if you have the right kind of buzzer:
    </p>

    <Note>
      <p>
        Make sure you buy <b>passive</b> buzzers. An active buzzer has its own
        oscillator and can only beep at one fixed pitch, so it cannot play a
        tune. A quick way to find out which one you have is to connect it
        straight to 5V and GND, an active buzzer beeps while a passive one only
        clicks.
      </p>
    </Note>

    <p>
      After connecting everything I gave the agent access to the Arduino.
      With{" "}
      <a href="https://arduino.github.io/arduino-cli/" target="_blank">
        arduino-cli
      </a>{" "}
      it can compile the code and upload it to the board by itself, and the
      code it wrote sends a short report every time the board starts, with
      whether the screen was found and how much memory is left. So it could
      even check part of the hardware without me.
    </p>
    <p>
      From then on building the show felt more like having a conversation
      than programming. The first version played &quot;Jingle Bells&quot; in
      three voices, with light effects and messages on the screen in three
      languages. Then I came up with new ideas: three more songs, more
      messages and lights that actually follow the notes of the music. I just
      described what I wanted, the agent wrote and uploaded the code, and I
      listened, looked and came up with the next idea. Both versions were
      done on the same Saturday.
    </p>

    <h2 id="learning-by-asking-questions">Learning by asking questions</h2>
    <p>
      The thing I enjoyed most was that I could ask questions about
      everything. In the past, when I followed a tutorial, I just picked the
      resistor that the tutorial recommended. It worked, so I never really
      knew why it had to be that one. Now I could simply ask how a resistor
      is chosen exactly, and got an explanation for my own circuit.
    </p>

    <p>
      <img
        src="/assets/images/blogs/christmas-show/resistor.webp"
        alt="A pin of 5 V, a 220 ohm resistor and a red LED of about 2 V: 3 V is left for the resistor, which gives about 14 mA, below the 20 mA a pin of the Uno should give"
        width="1600"
        height="720"
        loading="lazy"
        decoding="async"
      />
    </p>
    <blockquote>
      <p>Choosing the resistor for an LED</p>
    </blockquote>
    <p>
      It turns out to be quite simple. A pin of the Uno gives 5 volts when it
      is on, and a red LED uses about 2 volts of that. The rest, 3 volts, ends
      up over the resistor. With{" "}
      <a href="https://en.wikipedia.org/wiki/Ohm%27s_law" target="_blank">
        Ohm&apos;s law
      </a>{" "}
      (current = voltage ÷ resistance) a 220 ohm resistor lets about 14
      milliamps through. That is enough to make the LED nice and bright, and
      it stays below the 20 milliamps that a pin of the Uno should give.
      Without the resistor the LED would try to pull much more current than
      that, which can break the LED or the pin.
    </p>
    <p>
      The same goes for all the other small things I would normally just
      copy. Why does the button not need a resistor? Because the Uno has a
      pull-up resistor built in that can be turned on in code. Why can the
      normal Arduino sound function not play three voices at once? And how
      does a 128 by 64 pixel screen fit in a board with only 2 KB of memory?
      Every answer was about my own project, which makes it a lot easier to
      remember than an explanation from a textbook.
    </p>

    <h2 id="what-came-out-of-it">What came out of it</h2>
    <p>
      The result is a show that plays four Christmas songs:
      &quot;Jingle Bells&quot;, &quot;We Wish You a Merry Christmas&quot;,
      &quot;Silent Night&quot; and &quot;Deck the Halls&quot;, all
      traditional songs in the public domain. The tune plays on the first
      beeper, a harmony on the second and a bass line on the third. When no
      song is playing the LEDs glow softly and the screen shows a new
      Christmas message every 8 seconds.
    </p>
    <p>
      Playing three notes at the same time was the first challenge, because
      the Arduino function for sound,{" "}
      <a
        href="https://docs.arduino.cc/language-reference/en/functions/advanced-io/tone/"
        target="_blank"
      >
        <code>tone()</code>
      </a>
      , can only play one note at a time. So the agent skipped it and made
      the sound itself, with a timer that interrupts the program 32,000 times
      per second and switches each beeper on or off. The same timer dims the
      LEDs, and the screen is only drawn when there is time left, so the
      music never stutters.
    </p>

    <p>
      <img
        src="/assets/images/blogs/christmas-show/three-layers.webp"
        alt="Three layers: a timer interrupt 32,000 times per second for sound and LED dimming, a show clock 64 times per beat for notes, lights and the button, and loop() for the screen"
        width="1600"
        height="860"
        loading="lazy"
        decoding="async"
      />
    </p>
    <blockquote>
      <p>The sound and the lights never wait for the screen</p>
    </blockquote>

    <p>
      One of my ideas for the second version was lights that actually show
      the music. Now every note of the melody lights a short bar of two or
      three LEDs, low notes on the left and high notes on the right, so you
      can see the tune move along the row.
    </p>

    <p>
      <img
        src="/assets/images/blogs/christmas-show/light-ladder.webp"
        alt="The nine places a bar of light can stand in on six LEDs, and the first notes of Jingle Bells moving the bar from left to right"
        width="1600"
        height="900"
        loading="lazy"
        decoding="async"
      />
    </p>
    <blockquote>
      <p>The bar of light moves along with the tune</p>
    </blockquote>

    <p>
      And of course the screen shows Christmas wishes in English, Polish and
      Dutch, 54 in total. The font of the graphics library has no Polish
      letters, so the agent wrote code that draws letters like ą, ł and ś
      itself, pixel by pixel.
    </p>

    <p>
      <img
        src="/assets/images/blogs/christmas-show/messages.webp"
        alt="Three OLED screens showing Merry Christmas!, Wesołych Świąt! and Vrolijk kerstfeest!"
        width="1600"
        height="590"
        loading="lazy"
        decoding="async"
      />
    </p>
    <blockquote>
      <p>The same wish in English, Polish and Dutch</p>
    </blockquote>

    <h2 id="whats-next">What&apos;s next: a 3D printed case</h2>
    <p>
      Right now the show is still a breadboard full of wires, which is fine
      on my desk but not something you put under the Christmas tree. So the
      next step is a case to put it all in, which I still want to 3D print.
      And the 3D model for that case was made by Claude as well. Just like
      with the wiring diagram, I described what I needed and the agent
      created the model, so even the part of the project that I would
      normally need a CAD program for was taken care of.
    </p>

    <h2 id="anyone-can-do-this">Anyone can do this now</h2>
    <p>
      I have been a developer for years, but I think the biggest change is
      for people who are not. Before, starting with electronics meant finding
      a tutorial that matched your parts exactly and hoping nothing went
      wrong. Now you can tell an agent which parts you have and what you
      want to build, and it helps you with the wiring, writes the code and
      explains everything you want to know along the way. The parts for a
      project like this are cheap, and you learn a lot more than when you
      only follow instructions.
    </p>
    <p>
      If you want to try it yourself, all the code and the wiring diagram are
      on{" "}
      <a
        href="https://github.com/thebetar/ArduinoChristmas2026"
        target="_blank"
      >
        GitHub
      </a>
      . You can build the same show, or give the repository to your own agent
      and ask it to change it into something of your own. It compiles and
      uploads with two commands:
    </p>

    <Code>
      {`arduino-cli compile --fqbn arduino:avr:uno christmas_show
arduino-cli upload -p /dev/ttyACM0 --fqbn arduino:avr:uno --verify christmas_show`}
    </Code>

    <h2 id="conclusion">Conclusion</h2>
    <p>
      This was the most fun I have had with my yearly Christmas project so
      far. I could spend my time on the fun parts, coming up with ideas,
      putting it together and seeing and hearing the result, while the agent
      took care of the code and answered every question I had. And I finally
      know why I have been using 220 ohm resistors all these years!
    </p>
    <p>
      Merry Christmas, Wesołych Świąt and Vrolijk kerstfeest! What would you
      build with a microcontroller and an agent? Let me know in the comments
      or <a href="/contact">send me a message</a>!
    </p>
  </>
);
