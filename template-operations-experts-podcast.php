<?php
/**
 * Template Name: Operations Experts Podcast
 *
 * Hardcoded page template for the Operations Experts Podcast page.
 * No ACF required.
 *
 * Assets:
 *   CSS    : assets/styles/operations-experts-podcast.css
 *   JS     : assets/scripts/operations-experts-podcast.js
 *   Images : assets/images/
 *
 * @package McClaskey_Excellence_Institute
 */

// Enqueue page-specific CSS and JS
add_action( 'wp_enqueue_scripts', function () {

    wp_enqueue_style(
        'oep-styles',
        get_template_directory_uri() . '/assets/styles/operations-experts-podcast.css',
        array(),
        '1.0.0'
    );

    wp_enqueue_script(
        'oep-scripts',
        get_template_directory_uri() . '/assets/scripts/operations-experts-podcast.js',
        array(),
        '1.0.0',
        true // load in footer
    );

} );

get_header(); ?>

<!-- ============================================================
     OPERATIONS EXPERTS PODCAST PAGE
     ============================================================ -->

<div id="oep-page">

    <!-- ── HERO SECTION ───────────────────────────────────────── -->
    <section class="oep-hero">
        <div class="oep-hero__inner">

            <div class="oep-hero__circle oep-hero__circle--david">
                <img
                    src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/david-mcclaskey-circle.png' ); ?>"
                    alt="David McClaskey"
                />
            </div>

            <div class="oep-hero__content">
                <h1 class="oep-hero__title">OPERATIONS EXPERTS</h1>
                <p class="oep-hero__subtitle">
                    NEW EPISODES EVERY 1<sup>ST</sup> &amp; 3<sup>RD</sup> MONDAY
                </p>
            </div>

            <div class="oep-hero__circle oep-hero__circle--billy">
                <img
                    src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/billy-schaefer-circle.png' ); ?>"
                    alt="Billy Schaefer"
                />
            </div>

        </div>
    </section><!-- .oep-hero -->


    <!-- ── ABOUT & SPOTIFY SECTION ───────────────────────────── -->
    <section class="oep-about-spotify">
        <div class="oep-about-spotify__inner">

            <!-- About column -->
            <div class="oep-about">
                <h2 class="oep-section-title">About The Podcast</h2>
                <p class="oep-about__text">
                    Delight your customers, reduce errors, and increase repeat business.
                    Take your operations from ordinary to extraordinary. The McClaskey
                    Excellence Institute brings you the Operations Experts, a podcast
                    with hosts David McClaskey, Founder and President of the McClaskey
                    Excellence Institute, and Billy Schaefer, Vice-President of the
                    McClaskey Excellence Institute. Combined, they have over 80 years of
                    operations excellence experience to help companies deliver their
                    products and services 100% right, every time.
                </p>
            </div>

            <!-- Spotify embed column -->
            <div class="oep-spotify">
                <h2 class="oep-section-title">Listen on Spotify</h2>
                <iframe
                    style="border-radius: 12px;"
                    src="https://open.spotify.com/embed/show/00IlbNyMAOiWGj5lBHCm7H?utm_source=generator"
                    width="100%"
                    height="352"
                    frameborder="0"
                    allowfullscreen=""
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    class="oep-spotify__embed"
                ></iframe>
            </div>

        </div>
    </section><!-- .oep-about-spotify -->


    <!-- ── MAIN CONTENT: SIDEBAR + EPISODES ──────────────────── -->
    <div class="oep-main">
        <div class="oep-main__inner">

            <!-- Sidebar: Listen On -->
            <aside class="oep-sidebar">
                <div class="oep-sidebar__box">
                    <h3 class="oep-sidebar__title">Listen</h3>
                    <ul class="oep-listen-links">

                        <li>
                            <a href="https://open.spotify.com/show/00IlbNyMAOiWGj5lBHCm7H"
                               target="_blank" rel="noopener noreferrer"
                               class="oep-listen-link">
                                <img
                                    src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/spotify.svg"
                                    alt="Spotify"
                                    class="oep-listen-link__icon"
                                />
                                <span>SPOTIFY</span>
                            </a>
                        </li>

                        <li>
                            <a href="https://podcasts.apple.com/us/podcast/operations-experts/id1829535567"
                               target="_blank" rel="noopener noreferrer"
                               class="oep-listen-link">
                                <img
                                    src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/applepodcasts.svg"
                                    alt="Apple Podcasts"
                                    class="oep-listen-link__icon"
                                />
                                <span>APPLE PODCASTS</span>
                            </a>
                        </li>

                        <li>
                            <a href="https://music.amazon.com/podcasts/f88ffc57-2bc4-4c6a-83da-5b78093a5c39/operations-experts"
                               target="_blank" rel="noopener noreferrer"
                               class="oep-listen-link">
                                <img
                                    src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/amazon.svg"
                                    alt="Amazon Music"
                                    class="oep-listen-link__icon"
                                />
                                <span>AMAZON MUSIC</span>
                            </a>
                        </li>

                        <li>
                            <a href="https://www.audible.com/podcast/Operations-Experts/B0FKD9XJZQ?source_code=ASSGB149080119000H&share_location=pdp"
                               target="_blank" rel="noopener noreferrer"
                               class="oep-listen-link">
                                <img
                                    src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/audible.svg"
                                    alt="Audible"
                                    class="oep-listen-link__icon"
                                />
                                <span>AUDIBLE</span>
                            </a>
                        </li>

                        <li>
                            <a href="https://www.youtube.com/playlist?list=PLF2RurhI5yTnMNB406g33yX8m6jYRjlSO"
                               target="_blank" rel="noopener noreferrer"
                               class="oep-listen-link">
                                <img
                                    src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/youtube.svg"
                                    alt="YouTube"
                                    class="oep-listen-link__icon"
                                />
                                <span>YOUTUBE</span>
                            </a>
                        </li>

                    </ul>
                </div>
            </aside><!-- .oep-sidebar -->


            <!-- Episodes Section -->
            <main class="oep-episodes">

                <div class="oep-episodes__header">
                    <h2 class="oep-section-title">LATEST EPISODES</h2>
                </div>

                <p class="oep-episodes__scroll-hint">
                    &#8595;&nbsp; Scroll to see all episodes
                </p>

                <!-- Scrollable episode container — populated by JS from RSS feed -->
                <div class="oep-episodes__scroll-container">
                    <div id="oep-episodes-list" class="oep-episodes__list">
                        <div class="oep-loading">Loading episodes&hellip;</div>
                    </div>
                </div><!-- .oep-episodes__scroll-container -->

                <div class="oep-episodes__view-all">
                    <a href="https://open.spotify.com/show/00IlbNyMAOiWGj5lBHCm7H"
                       target="_blank" rel="noopener noreferrer"
                       class="oep-btn oep-btn--view-all">
                        VIEW ALL EPISODES &rarr;
                    </a>
                </div>

            </main><!-- .oep-episodes -->

        </div><!-- .oep-main__inner -->
    </div><!-- .oep-main -->


    <!-- ── HOSTS SECTION ──────────────────────────────────────── -->
    <section class="oep-hosts">
        <div class="oep-hosts__inner">

            <h2 class="oep-section-title oep-section-title--centered">Hosts</h2>

            <div class="oep-hosts__grid">

                <!-- Host: David McClaskey -->
                <div class="oep-host-card">
                    <div class="oep-host-card__image-wrap">
                        <a href="https://mcclaskeyexcellence.com/about/our-team-2/david-j-mcclaskey/"
                           target="_blank" rel="noopener noreferrer">
                            <img
                                src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/david-mcclaskey.jpeg' ); ?>"
                                alt="David McClaskey"
                                class="oep-host-card__image"
                            />
                        </a>
                    </div>
                    <div class="oep-host-card__info">
                        <a href="https://mcclaskeyexcellence.com/about/our-team-2/david-j-mcclaskey/"
                           target="_blank" rel="noopener noreferrer">
                            <h3 class="oep-host-card__name">David McClaskey</h3>
                        </a>
                        <p class="oep-host-card__role">
                            Host | President, McClaskey Excellence Institute
                        </p>
                        <div class="oep-host-card__social">
                            <a href="https://www.linkedin.com/in/david-mcclaskey-78133510/"
                               target="_blank" rel="noopener noreferrer"
                               class="oep-social-link"
                               aria-label="David McClaskey on LinkedIn">
                                <img
                                    src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/linkedin.svg"
                                    alt="LinkedIn"
                                    class="oep-social-link__icon"
                                />
                            </a>
                        </div>
                    </div>
                </div><!-- .oep-host-card -->

                <!-- Host: Billy Schaefer -->
                <div class="oep-host-card">
                    <div class="oep-host-card__image-wrap">
                        <a href="https://mcclaskeyexcellence.com/about/our-team-2/billy-schaefer-2/"
                           target="_blank" rel="noopener noreferrer">
                            <img
                                src="<?php echo esc_url( get_template_directory_uri() . '/assets/images/billy-schaefer.png' ); ?>"
                                alt="Billy Schaefer"
                                class="oep-host-card__image"
                            />
                        </a>
                    </div>
                    <div class="oep-host-card__info">
                        <a href="https://mcclaskeyexcellence.com/about/our-team-2/billy-schaefer-2/"
                           target="_blank" rel="noopener noreferrer">
                            <h3 class="oep-host-card__name">Billy Schaefer</h3>
                        </a>
                        <p class="oep-host-card__role">
                            Host | Vice President, McClaskey Excellence Institute
                        </p>
                        <div class="oep-host-card__social">
                            <a href="https://www.linkedin.com/in/billy-schaefer-b6a12041/"
                               target="_blank" rel="noopener noreferrer"
                               class="oep-social-link"
                               aria-label="Billy Schaefer on LinkedIn">
                                <img
                                    src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/linkedin.svg"
                                    alt="LinkedIn"
                                    class="oep-social-link__icon"
                                />
                            </a>
                        </div>
                    </div>
                </div><!-- .oep-host-card -->

            </div><!-- .oep-hosts__grid -->

        </div><!-- .oep-hosts__inner -->
    </section><!-- .oep-hosts -->

</div><!-- #oep-page -->

<?php get_footer(); ?>
