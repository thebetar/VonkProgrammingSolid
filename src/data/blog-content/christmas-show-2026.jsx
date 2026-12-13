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
      This year I wanted to take it a step further, so I built a complete
      Christmas show on an Arduino Uno: six LEDs that blink along with the
      music, three beepers that play Christmas songs in three voices, a small
      screen with Christmas wishes in English, Polish and Dutch and a button to
      start the next song.
    </p>
    <p>
      In this blog I explain what the show does, how it is wired and the parts
      I found most interesting to build, like playing three notes at the same
      time on a board that can officially only play one. All the code can be
      found on{" "}
      <a
        href="https://github.com/thebetar/ArduinoChristmas2026"
        target="_blank"
      >
        GitHub
      </a>
      , so if you want to build one yourself you can!
    </p>

    <h2 id="what-it-does">What it does</h2>
    <p>
      When you turn it on the show starts in idle mode. The LEDs glow softly,
      colour by colour, the beepers are silent and the screen shows a
      Christmas message that changes every 8 seconds. When you press the
      button the next message appears and the next song starts, with lights
      that blink along with its notes. The song plays once and then the show
      goes back to idle. The songs take turns in this order:
    </p>
    <table>
      <tbody>
        <tr>
          <td>
            <b>Song</b>
          </td>
          <td>
            <b>Key</b>
          </td>
          <td>
            <b>Tempo</b>
          </td>
          <td>
            <b>Length</b>
          </td>
        </tr>
        <tr>
          <td>Jingle Bells</td>
          <td>G major</td>
          <td>144 BPM</td>
          <td>80 seconds</td>
        </tr>
        <tr>
          <td>We Wish You a Merry Christmas</td>
          <td>F major</td>
          <td>168 BPM</td>
          <td>36 seconds</td>
        </tr>
        <tr>
          <td>Silent Night</td>
          <td>B♭ major</td>
          <td>120 BPM</td>
          <td>72 seconds</td>
        </tr>
        <tr>
          <td>Deck the Halls</td>
          <td>D major</td>
          <td>132 BPM</td>
          <td>58 seconds</td>
        </tr>
      </tbody>
    </table>
    <p>
      All four are traditional songs that are in the public domain, arranged
      for this project in three voices. The tune plays on the first beeper, a
      harmony (mostly a third or a sixth below the tune) on the second and a
      bass line on the third. If you press the button while a song is
      playing only the message changes, so you can click through the wishes
      without stopping the music.
    </p>

    <h2 id="the-hardware">The hardware</h2>
    <p>The parts are cheap and easy to find:</p>
    <ul>
      <li>
        <p>An Arduino Uno</p>
      </li>
      <li>
        <p>Six LEDs (two red, two green and two yellow) with a 220 ohm resistor each</p>
      </li>
      <li>
        <p>Three passive buzzers with a 100 ohm resistor each</p>
      </li>
      <li>
        <p>A push button</p>
      </li>
      <li>
        <p>A 128x64 OLED screen with an SSD1306 controller that talks I2C</p>
      </li>
      <li>
        <p>A breadboard and some wires</p>
      </li>
    </ul>
    <p>
      Every component gets its own pin and goes back to a shared ground rail.
      The screen only needs four wires, two for power and two for the I2C
      connection (SDA and SCL). The button does not even need a resistor,
      because the Uno has a pull-up resistor built in that can be turned on
      in code. The diagram below shows how everything is connected.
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
      <p>The wiring diagram of the show</p>
    </blockquote>

    <Note>
      <p>
        Make sure you buy <b>passive</b> buzzers. An active buzzer has its own
        oscillator and can only beep at one fixed pitch, so it cannot play a
        tune. A quick way to find out which one you have is to connect it
        straight to 5V and GND, an active buzzer beeps while a passive one only
        clicks.
      </p>
    </Note>

    <h2 id="three-voices-on-one-board">Three voices on one board</h2>
    <p>
      The first problem I ran into is that the Arduino function for playing
      sound,{" "}
      <a
        href="https://docs.arduino.cc/language-reference/en/functions/advanced-io/tone/"
        target="_blank"
      >
        <code>tone()</code>
      </a>
      , can only play one note at a time. That is fine for a simple melody, but
      I wanted a harmony and a bass line as well. The solution was to skip the
      library completely and make the sound myself.
    </p>
    <p>
      A beeper makes sound by switching its pin on and off very quickly, the
      faster you switch the higher the note. So I set up a hardware timer on
      the Uno that interrupts the program 32,000 times per second. Every time
      it fires it decides for each of the three beepers whether its pin should
      be on or off. It does this with a trick called a phase accumulator: every
      voice has a counter, and on every interrupt a number is added to it. When
      the counter overflows it starts at zero again, and the top bit of the
      counter is the square wave that goes to the pin. A bigger number makes
      the counter wrap around sooner, which gives a higher note.
    </p>

    <Code>
      {`// Adds the increment to one voice's phase and returns \`bit\` if the wave is high.
static inline uint8_t stepVoice(uint8_t voice, uint8_t bit) {
  uint16_t p = phase[voice] + increment[voice];
  phase[voice] = p;
  return (p & 0x8000) ? bit : 0;
}

// frequency = increment * 32000 / 65536`}
    </Code>

    <p>
      The same interrupt also dims the six LEDs. The Uno can only turn a pin
      fully on or fully off, so to make an LED half as bright you turn it on
      half of the time, fast enough that your eyes do not notice. This is
      called PWM, and here it is done in software with 64 brightness steps
      that refresh 500 times per second.
    </p>
    <p>
      On top of that there is a second, slower clock that ticks 64 times per
      beat of the song. This one starts and stops the notes, updates the light
      effects and reads the button. Because this clock runs on the tempo of
      the song, changing the tempo of a song is a single number and the notes
      and the lights automatically follow.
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
      The normal <code>loop()</code> of the Arduino program only does one
      thing, which is redrawing the screen when the message changes. Drawing
      the screen takes about 50 milliseconds, which is long enough to hear a
      hiccup in the music if everything ran in the same loop. Because the
      sound and the lights run from the timer interrupts they simply keep
      going while the screen is being drawn, so the music never stutters.
    </p>

    <h2 id="lights-that-follow-the-music">Lights that follow the music</h2>
    <p>
      I did not want the lights to just blink randomly, they should actually
      show the music. So during a song every note of the melody lights a short
      bar of two or three neighbouring LEDs: low notes on the left and high
      notes on the right. When a song starts, its notes are spread over the
      nine places the bar can stand in, so the bar uses the whole row no
      matter how high or low the song is.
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
      This means the bar moves when the tune moves, repeated notes blink one
      by one and long notes stay lit longer than short ones. To make repeated
      notes sound and look separate, every note is silenced a few
      milliseconds before its end and the lights use that short gap to blink.
      Under the bar each part of a song adds something softer:
    </p>
    <ul>
      <li>
        <p>
          The bass or the harmony softly lights both LEDs of a colour, picked
          by the note's step in the scale of the song's key
        </p>
      </li>
      <li>
        <p>A faint wave of light that rolls along the LEDs once per bar</p>
      </li>
      <li>
        <p>
          A finale at the end of every song, with a glow that grows towards
          the last note, which lights up all LEDs and then fades out slowly
        </p>
      </li>
    </ul>
    <p>
      For &quot;Silent Night&quot; the lights fade in and out more softly, it
      did not feel right to have them flash on such a calm song.
    </p>

    <h2 id="christmas-wishes-in-three-languages">
      Christmas wishes in three languages
    </h2>
    <p>
      The screen shows 54 Christmas wishes, in English, Polish and Dutch in
      turn. Most of them are the usual ones like &quot;Merry Christmas!&quot;,
      but there are some more playful ones in between, like
      &quot;Smacznych pierogów!&quot; and &quot;Tijd voor cacao!&quot;. The
      screen centres every message, breaks the lines between words and picks
      the largest text size that still fits.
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
    <p>
      The Polish wishes came with a challenge of their own. The built-in font
      of the graphics library has no Polish letters, so letters like ą, ę, ł
      and ś are drawn by the program itself, pixel by pixel in the same 5x7
      style as the rest of the font.
    </p>
    <p>
      Memory was the other challenge. The Uno only has 2 KB of RAM, and the
      screen needs 1 KB of that to keep a copy of every pixel. Even the
      standard <code>Serial</code> object for sending debug output keeps 157
      bytes for its buffers forever, so the show uses its own tiny version
      that only sends a short report when it starts. This is the kind of
      thing that you never think about when building web applications, and I
      have to say I enjoyed it a lot. It reminded me of what I wrote in{" "}
      <a href="/blogs/opening-the-black-box" target="_self">
        opening the black box
      </a>
      , you only really appreciate these tools once you have to work without
      them.
    </p>

    <h2 id="songs-as-data">Songs as data</h2>
    <p>
      Every song lives in its own file, with one bar of music per line and
      three tables per section: the melody, the harmony and the bass. Here is
      the start of &quot;Jingle Bells&quot;:
    </p>

    <Code>
      {`constexpr Note VERSE_A_MELODY[] PROGMEM = {
  { D5, QUARTER }, { B5, QUARTER }, { A5, QUARTER }, { G5, QUARTER }, // Dash-ing through the
  { D5, DOTTED_HALF }, { D5, EIGHTH }, { D5, EIGHTH },                // snow, in a
  ...
};

SECTION(VERSE_A, STEPS_PER_BAR);`}
    </Code>

    <p>
      The <code>SECTION</code> line at the end is my favourite part. It
      checks the section while the code is being compiled. If a bar does not
      add up to a full bar, if the three voices get out of step or if a note
      is too high or too low for the beepers, the sketch simply does not
      compile and the error tells you which section is wrong. Writing music
      note by note is very easy to get wrong, so having the compiler check it
      saves a lot of listening and counting.
    </p>
    <p>
      Adding a new song is a matter of copying one of the song files, writing
      in the notes and setting the tempo and the key. Because the notes are
      stored in the flash memory of the board (that is what{" "}
      <code>PROGMEM</code> means) instead of the RAM, the songs do not take
      away any of the 2 KB that the rest of the program needs.
    </p>

    <h2 id="build-your-own">Build your own</h2>
    <p>
      If you want to build this yourself, everything you need is in the{" "}
      <a
        href="https://github.com/thebetar/ArduinoChristmas2026"
        target="_blank"
      >
        GitHub repository
      </a>
      , including a simple blink sketch to test your board first. Next to the
      Arduino IDE you need three libraries that can be installed with its
      library manager: Adafruit SSD1306, Adafruit GFX Library and Adafruit
      BusIO. You can also compile and upload it from the command line using{" "}
      <code>arduino-cli</code>:
    </p>

    <Code>
      {`arduino-cli compile --fqbn arduino:avr:uno christmas_show
arduino-cli upload -p /dev/ttyACM0 --fqbn arduino:avr:uno --verify christmas_show`}
    </Code>

    <p>
      The README also explains how to change the messages, the order of the
      songs and the tempo, or how to add a song of your own. If you are new to
      microcontrollers, my blog about{" "}
      <a href="/blogs/iot-hobby" target="_self">
        IoT as a hobby
      </a>{" "}
      has a step by step guide to get started.
    </p>

    <h2 id="conclusion">Conclusion</h2>
    <p>
      What started as a blinking LED turned into a small Christmas show with
      music, lights and wishes in three languages, all running on a board
      with 2 KB of memory. I learned a lot about timers, interrupts and how
      much you can squeeze out of a microcontroller when you stop relying on
      the standard libraries. And it is a lot more fun to show to friends and
      family than most of the code I write!
    </p>
    <p>
      Merry Christmas, Wesołych Świąt and Vrolijk kerstfeest! I am curious
      which song you would add to the show, so let me know in the comments or{" "}
      <a href="/contact">send me a message</a>!
    </p>
  </>
);
