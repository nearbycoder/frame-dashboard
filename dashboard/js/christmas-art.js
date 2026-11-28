// Handcrafted illustrated Christmas SVG artwork (WebView 106 & lite-mode safe).
(function () {
  'use strict';
  App.festiveArt = {
    // Hero Today-screen vignette: glowing Christmas tree, jolly Santa with bell, and wrapped gifts.
    heroChristmas: function () {
      return '<svg class="festive-hero-svg" width="228" height="154" viewBox="0 0 232 158" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // Snow drift ground shadow
        '<ellipse cx="118" cy="148" rx="102" ry="8" fill="#123124" fill-opacity="0.16"/>' +
        '<ellipse cx="118" cy="145" rx="96" ry="7" fill="#FFFDF8" fill-opacity="0.72"/>' +
        // === Decorated Christmas Tree (left-center) ===
        '<g transform="translate(8 4)">' +
          // Trunk
          '<rect x="64" y="120" width="18" height="20" rx="3" fill="#6E3F1E" stroke="#3D200C" stroke-width="2"/>' +
          // Bottom tier
          '<path d="M73 56L22 124h102L73 56z" fill="#185C3A" stroke="#0D3822" stroke-width="2.2" stroke-linejoin="round"/>' +
          // Middle tier
          '<path d="M73 32L32 92h82L73 32z" fill="#1E6F46" stroke="#0D3822" stroke-width="2.2" stroke-linejoin="round"/>' +
          // Top tier
          '<path d="M73 14L44 58h58L73 14z" fill="#258454" stroke="#0D3822" stroke-width="2.2" stroke-linejoin="round"/>' +
          // Golden tinsel garlands
          '<path d="M52 46Q73 58 94 46" stroke="#F4C444" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
          '<path d="M40 78Q73 94 106 78" stroke="#F4C444" stroke-width="2.8" stroke-linecap="round" fill="none"/>' +
          '<path d="M29 111Q73 128 117 111" stroke="#F4C444" stroke-width="2.8" stroke-linecap="round" fill="none"/>' +
          // Glowing star on top
          '<circle cx="73" cy="12" r="12" fill="#F8D25B" fill-opacity="0.32"/>' +
          '<path d="M73 1l3.2 6.8 7.5 1-5.5 5.2 1.4 7.4L73 17.8l-6.6 3.6 1.4-7.4-5.5-5.2 7.5-1z" fill="#F8C83E" stroke="#9E6E0B" stroke-width="1.5" stroke-linejoin="round"/>' +
          // Colorful glowing ornaments
          '<circle cx="62" cy="44" r="4.8" fill="#D4282E" stroke="#781115" stroke-width="1.3"/>' +
          '<circle cx="84" cy="48" r="4.5" fill="#F5C342" stroke="#8C620B" stroke-width="1.3"/>' +
          '<circle cx="54" cy="74" r="5" fill="#46A6E8" stroke="#185482" stroke-width="1.3"/>' +
          '<circle cx="74" cy="70" r="5.2" fill="#D4282E" stroke="#781115" stroke-width="1.3"/>' +
          '<circle cx="94" cy="76" r="4.8" fill="#F5C342" stroke="#8C620B" stroke-width="1.3"/>' +
          '<circle cx="44" cy="108" r="5.2" fill="#F5C342" stroke="#8C620B" stroke-width="1.3"/>' +
          '<circle cx="68" cy="104" r="5.4" fill="#D4282E" stroke="#781115" stroke-width="1.3"/>' +
          '<circle cx="90" cy="109" r="5.2" fill="#46A6E8" stroke="#185482" stroke-width="1.3"/>' +
          '<circle cx="106" cy="116" r="4.4" fill="#D4282E" stroke="#781115" stroke-width="1.3"/>' +
          // Sparkle dots
          '<circle cx="60" cy="42.5" r="1.3" fill="#FFFDF8"/>' +
          '<circle cx="72" cy="68.5" r="1.4" fill="#FFFDF8"/>' +
          '<circle cx="66" cy="102.5" r="1.4" fill="#FFFDF8"/>' +
          // Wrapped presents under tree
          '<rect x="12" y="118" width="28" height="22" rx="3" fill="#C9262C" stroke="#6E1216" stroke-width="1.8"/>' +
          '<rect x="23" y="118" width="6" height="22" fill="#F5C342"/>' +
          '<rect x="12" y="126" width="28" height="5" fill="#F5C342"/>' +
          '<path d="M26 118c-5-6-10-4-8 0M26 118c5-6 10-4 8 0" stroke="#F5C342" stroke-width="2.2" stroke-linecap="round"/>' +
          '<rect x="44" y="123" width="22" height="17" rx="3" fill="#2A74B5" stroke="#143D63" stroke-width="1.8"/>' +
          '<rect x="52" y="123" width="5" height="17" fill="#FFFDF8"/>' +
          '<rect x="44" y="129" width="22" height="4.5" fill="#FFFDF8"/>' +
        '</g>' +
        // === Jolly Santa standing beside the tree ===
        '<g transform="translate(122 36)">' +
          // Boots
          '<ellipse cx="32" cy="105" rx="9" ry="5.5" fill="#241B18"/>' +
          '<ellipse cx="54" cy="105" rx="9" ry="5.5" fill="#241B18"/>' +
          // Red coat & fur hem
          '<path d="M18 66c0-14 10-22 25-22s25 8 25 22l4 32H14l4-32z" fill="#C9242B" stroke="#751216" stroke-width="2" stroke-linejoin="round"/>' +
          '<rect x="13" y="92" width="60" height="9" rx="4.5" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="1.5"/>' +
          // Belt & gold buckle
          '<rect x="16" y="74" width="54" height="8" fill="#261E1B"/>' +
          '<rect x="37" y="72.5" width="12" height="11" rx="2" fill="none" stroke="#F5C342" stroke-width="2.6"/>' +
          // Waving arm holding a golden jingle bell!
          '<path d="M64 56c10-6 16-14 18-22" stroke="#C9242B" stroke-width="11" stroke-linecap="round"/>' +
          '<circle cx="82" cy="34" r="5.5" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="1.3"/>' +
          '<circle cx="84" cy="27" r="6" fill="#2A6E3E" stroke="#143D21" stroke-width="1.5"/>' +
          // Golden jingle bell in hand
          '<g transform="translate(83 10)">' +
            '<circle cx="7" cy="10" r="8" fill="#F6C442" stroke="#99690A" stroke-width="1.7"/>' +
            '<path d="M2 12h10" stroke="#99690A" stroke-width="1.6"/>' +
            '<circle cx="7" cy="14" r="1.7" fill="#99690A"/>' +
            '<path d="M16 4l4-2M17 10h4M15 16l4 2" stroke="#F6C442" stroke-width="1.8" stroke-linecap="round"/>' +
          '</g>' +
          // Left arm
          '<path d="M21 58c-7 6-9 13-7 20" stroke="#C9242B" stroke-width="10" stroke-linecap="round"/>' +
          '<circle cx="14" cy="78" r="5.2" fill="#2A6E3E" stroke="#143D21" stroke-width="1.4"/>' +
          // Santa face
          '<circle cx="43" cy="36" r="16" fill="#FCD6BC" stroke="#B88463" stroke-width="1.8"/>' +
          // Fluffy beard & mustache
          '<path d="M25 38c0 16 8 25 18 25s18-9 18-25c-4 5-10 7-18 7s-14-2-18-7z" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="1.6" stroke-linejoin="round"/>' +
          '<path d="M31 41c4-4 9-3 12 0 3-3 8-4 12 0-3 4-9 4-12 1-3 3-9 3-12-1z" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="1.4"/>' +
          // Rosy cheeks, nose, merry eyes
          '<ellipse cx="33" cy="38" rx="3.4" ry="2.2" fill="#EA7B73" fill-opacity="0.72"/>' +
          '<ellipse cx="53" cy="38" rx="3.4" ry="2.2" fill="#EA7B73" fill-opacity="0.72"/>' +
          '<circle cx="43" cy="37.5" r="3.4" fill="#E36C64"/>' +
          '<circle cx="36.5" cy="32.5" r="2.1" fill="#1D1917"/>' +
          '<circle cx="49.5" cy="32.5" r="2.1" fill="#1D1917"/>' +
          '<circle cx="37.2" cy="31.8" r="0.7" fill="#FFFFFF"/>' +
          '<circle cx="50.2" cy="31.8" r="0.7" fill="#FFFFFF"/>' +
          // Santa hat with fluffy pom-pom
          '<path d="M26 26c2-15 16-22 28-18 8 3 13 9 15 15-8-4-13-2-18 3H26z" fill="#C9242B" stroke="#751216" stroke-width="1.8" stroke-linejoin="round"/>' +
          '<rect x="24" y="21" width="38" height="8" rx="4" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="1.5"/>' +
          '<circle cx="69" cy="23" r="5.5" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="1.5"/>' +
        '</g>' +
      '</svg>';
    },

    // Cute colorful mini Santa badge for Today & Ambient countdown pills.
    miniSanta: function (size) {
      size = size || 22;
      return '<svg class="i festive-mini-santa" width="' + size + '" height="' + size + '" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M7 13c1-8 9-11 16-8 3 1 5 4 6 7-4-2-7-1-9 1H7z" fill="#C9242B" stroke="#751216" stroke-width="1.3" stroke-linejoin="round"/>' +
        '<circle cx="27" cy="12.5" r="2.8" fill="#FFFDF8" stroke="#C9C2B6" stroke-width="1"/>' +
        '<circle cx="15" cy="18" r="8" fill="#FCD6BC" stroke="#B88463" stroke-width="1.2"/>' +
        '<path d="M7 18.5c0 7.5 3.6 11.5 8 11.5s8-4 8-11.5c-2 2.5-5 3.5-8 3.5s-6-1-8-3.5z" fill="#FFFDF8" stroke="#C9C2B6" stroke-width="1.2"/>' +
        '<rect x="6" y="11" width="18" height="4.2" rx="2.1" fill="#FFFDF8" stroke="#C9C2B6" stroke-width="1"/>' +
        '<circle cx="12.2" cy="16.8" r="1.2" fill="#1D1917"/>' +
        '<circle cx="17.8" cy="16.8" r="1.2" fill="#1D1917"/>' +
        '<circle cx="15" cy="19.2" r="1.9" fill="#E36C64"/>' +
      '</svg>';
    },

    // Jolly Snowman with top hat, carrot nose & scarf (Chores card)
    snowmanCard: function () {
      return '<svg class="festive-card-art" width="76" height="72" viewBox="0 0 76 74" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<ellipse cx="38" cy="68" rx="26" ry="5" fill="#123124" fill-opacity="0.16"/>' +
        // Stick arms
        '<path d="M18 46L6 38m5 4l-3-6M58 46l12-8m-5 4l3-6" stroke="#6E4422" stroke-width="2.6" stroke-linecap="round"/>' +
        // Bottom & head snowballs
        '<circle cx="38" cy="51" r="17" fill="#FFFDF8" stroke="#B4C6D4" stroke-width="2"/>' +
        '<circle cx="38" cy="27" r="12.5" fill="#FFFDF8" stroke="#B4C6D4" stroke-width="2"/>' +
        // Buttons
        '<circle cx="38" cy="46" r="2.2" fill="#2A2422"/>' +
        '<circle cx="38" cy="54" r="2.2" fill="#2A2422"/>' +
        // Red scarf
        '<rect x="25" y="34" width="26" height="6.5" rx="3.2" fill="#C9242B" stroke="#751216" stroke-width="1.4"/>' +
        '<path d="M44 39l5 13-7 2-3-14z" fill="#C9242B" stroke="#751216" stroke-width="1.4" stroke-linejoin="round"/>' +
        // Face: coal eyes, carrot nose, rosy cheeks, smile
        '<circle cx="33.5" cy="24.5" r="1.9" fill="#1E1B1A"/>' +
        '<circle cx="42.5" cy="24.5" r="1.9" fill="#1E1B1A"/>' +
        '<path d="M38 26.5l10 2.5-10 2z" fill="#ED7B22" stroke="#994709" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<circle cx="30" cy="28.5" r="2" fill="#EA7B73" fill-opacity="0.65"/>' +
        '<path d="M33.5 31.5q4.5 3.2 9 0" stroke="#1E1B1A" stroke-width="1.6" stroke-linecap="round"/>' +
        // Top hat with holly
        '<g transform="translate(38 15) rotate(-6)">' +
          '<rect x="-10" y="-12" width="20" height="13" rx="2" fill="#262428" stroke="#121114" stroke-width="1.6"/>' +
          '<rect x="-10" y="-4" width="20" height="4" fill="#C9242B"/>' +
          '<ellipse cx="0" cy="1" rx="15" ry="3.4" fill="#262428" stroke="#121114" stroke-width="1.6"/>' +
          '<ellipse cx="7" cy="-3" rx="4" ry="2" transform="rotate(-20 7 -3)" fill="#227A48"/>' +
          '<circle cx="5" cy="-2" r="2" fill="#E02E34"/>' +
        '</g>' +
      '</svg>';
    },

    // Stack of wrapped Christmas gifts + candy cane (Shopping card)
    giftsCard: function () {
      return '<svg class="festive-card-art" width="84" height="72" viewBox="0 0 86 74" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<ellipse cx="43" cy="68" rx="34" ry="5" fill="#123124" fill-opacity="0.16"/>' +
        // Candy cane peeking behind
        '<g transform="translate(56 8) rotate(16)">' +
          '<path d="M8 44V12a7 7 0 0 1 14 0v4" stroke="#FFFDF8" stroke-width="6.5" stroke-linecap="round"/>' +
          '<path d="M8 44V12a7 7 0 0 1 14 0v4" stroke="#C9242B" stroke-width="6.5" stroke-dasharray="5 5" stroke-linecap="round"/>' +
          '<path d="M8 44V12a7 7 0 0 1 14 0v4" stroke="#8C171B" stroke-width="1.2" stroke-linecap="round" fill="none"/>' +
        '</g>' +
        // Green gift box (right-back)
        '<rect x="44" y="34" width="30" height="32" rx="4" fill="#1E7346" stroke="#0F4227" stroke-width="2"/>' +
        '<rect x="56" y="34" width="6" height="32" fill="#F5C342"/>' +
        '<rect x="44" y="47" width="30" height="6" fill="#F5C342"/>' +
        '<path d="M59 34c-6-7-12-4-9 0M59 34c6-7 12-4 9 0" stroke="#F5C342" stroke-width="2.5" stroke-linecap="round"/>' +
        // Crimson gift box (left-front)
        '<rect x="10" y="30" width="40" height="36" rx="4" fill="#C9242B" stroke="#751216" stroke-width="2"/>' +
        '<rect x="8" y="27" width="44" height="9" rx="3" fill="#DD333A" stroke="#751216" stroke-width="2"/>' +
        '<rect x="26.5" y="27" width="7" height="39" fill="#F5C342"/>' +
        '<rect x="10" y="46" width="40" height="6.5" fill="#F5C342"/>' +
        '<path d="M30 27c-8-9-16-5-11 0M30 27c8-9 16-5 11 0" fill="#F8D25B" stroke="#9E6E0B" stroke-width="1.8" stroke-linejoin="round"/>' +
      '</svg>';
    },

    // Golden jingle bells with crimson bow & holly (Lights card)
    jingleBellsCard: function () {
      return '<svg class="festive-card-art" width="80" height="72" viewBox="0 0 82 74" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // Warm magical sparkles
        '<path d="M12 16l2 4 4 2-4 2-2 4-2-4-4-2 4-2zM70 14l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#F5C342"/>' +
        // Holly leaves behind bow
        '<path d="M40 20c-12-8-22-4-24 6 9 3 17 2 24-6z" fill="#1F7546" stroke="#0E4025" stroke-width="1.6"/>' +
        '<path d="M42 20c12-8 22-4 24 6-9 3-17 2-24-6z" fill="#1F7546" stroke="#0E4025" stroke-width="1.6"/>' +
        // Left golden bell
        '<g transform="translate(28 45) rotate(18)">' +
          '<path d="M-15 10c0-14 6-24 15-24s15 10 15 24l4 5H-19l4-5z" fill="#F4C040" stroke="#8F610A" stroke-width="2" stroke-linejoin="round"/>' +
          '<path d="M-9 -6c-2 5-3 10-3 15" stroke="#FFF1B8" stroke-width="2.6" stroke-linecap="round"/>' +
          '<circle cx="0" cy="17" r="4.2" fill="#D18E17" stroke="#8F610A" stroke-width="1.6"/>' +
        '</g>' +
        // Right golden bell
        '<g transform="translate(54 45) rotate(-18)">' +
          '<path d="M-15 10c0-14 6-24 15-24s15 10 15 24l4 5H-19l4-5z" fill="#F8CD56" stroke="#8F610A" stroke-width="2" stroke-linejoin="round"/>' +
          '<path d="M-9 -6c-2 5-3 10-3 15" stroke="#FFF4C7" stroke-width="2.6" stroke-linecap="round"/>' +
          '<circle cx="0" cy="17" r="4.2" fill="#D18E17" stroke="#8F610A" stroke-width="1.6"/>' +
        '</g>' +
        // Crimson ribbon bow
        '<path d="M41 24c-10-10-20-6-18 2 2 6 11 5 18-2z" fill="#D4282E" stroke="#781115" stroke-width="1.7"/>' +
        '<path d="M41 24c10-10 20-6 18 2-2 6-11 5-18-2z" fill="#D4282E" stroke="#781115" stroke-width="1.7"/>' +
        '<path d="M38 26l-6 14 7-3 2-11zM44 26l6 14-7-3-2-11z" fill="#B81E24" stroke="#781115" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<circle cx="41" cy="24" r="4.5" fill="#E3363C" stroke="#781115" stroke-width="1.6"/>' +
      '</svg>';
    },

    // Full Santa Sleigh + Prancing Reindeer + Rudolph flyover SVG!
    santaSleigh: function () {
      return '<svg class="santa-sleigh-svg" width="460" height="128" viewBox="0 0 460 128" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // Trailing magical golden stardust & sparkles
        '<g class="santa-sparkle">' +
          '<path d="M18 76l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="#FFE07A"/>' +
          '<path d="M52 58l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2z" fill="#FFF4C2"/>' +
          '<path d="M44 96l2.2 4.8 4.8 2.2-4.8 2.2-2.2 4.8-2.2-4.8-4.8-2.2 4.8-2.2z" fill="#F6C442"/>' +
          '<circle cx="76" cy="86" r="3.2" fill="#FFE285"/>' +
          '<circle cx="30" cy="62" r="2.6" fill="#FFFFFF" fill-opacity="0.88"/>' +
          '<circle cx="66" cy="104" r="2.4" fill="#FFE285"/>' +
          '<circle cx="88" cy="64" r="2.2" fill="#FFF4C2"/>' +
          '<path d="M12 88Q55 92 98 84" stroke="#F8D25B" stroke-width="2.2" stroke-dasharray="5 6" stroke-linecap="round" stroke-opacity="0.75"/>' +
          '<path d="M24 72Q62 76 102 70" stroke="#FFF4C2" stroke-width="1.8" stroke-dasharray="4 7" stroke-linecap="round" stroke-opacity="0.65"/>' +
        '</g>' +

        // === Santa's Sleigh + Gift Sack + Santa (x: 92..242) ===
        '<g transform="translate(88 18)">' +
          // Toy sack overflowing with gifts
          '<ellipse cx="38" cy="48" rx="28" ry="24" fill="#9E6230" stroke="#593213" stroke-width="2.2"/>' +
          '<rect x="16" y="20" width="16" height="16" rx="2.5" transform="rotate(-14 16 20)" fill="#2E854E" stroke="#144526" stroke-width="1.6"/>' +
          '<rect x="34" y="14" width="18" height="18" rx="2.5" transform="rotate(10 34 14)" fill="#3885C9" stroke="#184775" stroke-width="1.6"/>' +
          '<rect x="41" y="14" width="4" height="18" transform="rotate(10 34 14)" fill="#F5C342"/>' +
          '<rect x="20" y="24" width="14" height="3.5" transform="rotate(-14 16 20)" fill="#F5C342"/>' +
          // Candy cane sticking out of sack
          '<path d="M52 28l6-14a4 4 0 0 1 7 3" stroke="#FFFDF8" stroke-width="4.5" stroke-linecap="round"/>' +
          '<path d="M52 28l6-14a4 4 0 0 1 7 3" stroke="#D4282E" stroke-width="4.5" stroke-dasharray="3.5 3.5" stroke-linecap="round"/>' +

          // Santa seated in sleigh
          '<path d="M68 58c0-13 9-20 21-20s21 7 21 20v16H68V58z" fill="#C9242B" stroke="#751216" stroke-width="2"/>' +
          '<rect x="68" y="59" width="42" height="6" fill="#261E1B"/>' +
          '<rect x="85" y="57.5" width="9" height="9" rx="1.5" fill="none" stroke="#F5C342" stroke-width="2.2"/>' +
          // Waving Santa arm
          '<path d="M74 48c-8-8-10-16-8-22" stroke="#C9242B" stroke-width="9" stroke-linecap="round"/>' +
          '<circle cx="66" cy="24" r="4.8" fill="#226E3E" stroke="#123D22" stroke-width="1.4"/>' +
          // Santa head, beard, hat
          '<circle cx="91" cy="27" r="13.5" fill="#FCD6BC" stroke="#B88463" stroke-width="1.7"/>' +
          '<path d="M76 29c0 13 6.5 19 15 19s15-6 15-19c-3 4-8 6-15 6s-12-2-15-6z" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="1.5"/>' +
          '<circle cx="96" cy="25" r="1.9" fill="#1D1917"/>' +
          '<circle cx="101" cy="28" r="2.7" fill="#E36C64"/>' +
          '<path d="M76 20c2-12 13-17 24-13 6 2 10 6 11 11-7-3-11-1-15 2H76z" fill="#C9242B" stroke="#751216" stroke-width="1.7" stroke-linejoin="round"/>' +
          '<rect x="75" y="16" width="30" height="6.5" rx="3.2" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="1.3"/>' +
          '<circle cx="71" cy="18" r="4.5" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="1.3"/>' +

          // Sleigh body (classic curved crimson & gold)
          '<path d="M12 46c8 2 14 14 26 16h54c14 0 24-12 34-18 6-3 12 0 11 7-2 14-14 31-34 31H32C16 82 6 68 6 52c0-5 3-7 6-6z" fill="#C9242B" stroke="#751216" stroke-width="2.4" stroke-linejoin="round"/>' +
          // Gold sleigh trim stripe
          '<path d="M15 56c10 10 22 14 38 14h46c14 0 24-7 32-16" stroke="#F5C342" stroke-width="3.6" stroke-linecap="round" fill="none"/>' +
          // Curved golden sleigh runners
          '<path d="M18 94h112c12 0 20-7 22-17" stroke="#E8AE28" stroke-width="4.5" stroke-linecap="round" fill="none"/>' +
          '<path d="M18 94h112c12 0 20-7 22-17" stroke="#FFF0B3" stroke-width="1.4" stroke-linecap="round" fill="none"/>' +
          '<path d="M36 82l-4 12M72 82v12M106 82l4 12" stroke="#D6991C" stroke-width="3.6" stroke-linecap="round"/>' +
        '</g>' +

        // Golden reins connecting sleigh to both reindeer
        '<path d="M214 66Q256 76 292 66Q336 74 378 60" stroke="#F5C342" stroke-width="2.2" fill="none"/>' +
        '<path d="M218 72Q262 84 298 70Q342 80 384 65" stroke="#D99B1C" stroke-width="1.8" fill="none"/>' +

        // === Back Reindeer (Dasher, x: 256..342) ===
        '<g transform="translate(256 36)">' +
          // Prancing legs
          '<path d="M22 46l-10 16M30 48l-4 18M56 44l10 14M62 42l14 8" stroke="#7A4824" stroke-width="4.2" stroke-linecap="round"/>' +
          // Tail
          '<path d="M14 32l-7-5" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"/>' +
          // Body & neck
          '<ellipse cx="42" cy="36" rx="26" ry="13" fill="#9A5D30" stroke="#573114" stroke-width="2"/>' +
          '<path d="M58 30l12-16" stroke="#9A5D30" stroke-width="11" stroke-linecap="round"/>' +
          // Festive red harness with golden jingle bells!
          '<path d="M36 23l12 24" stroke="#C9242B" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="40" cy="31" r="2.8" fill="#F6C442"/><circle cx="44" cy="39" r="2.8" fill="#F6C442"/>' +
          // Head & antlers
          '<ellipse cx="75" cy="14" rx="11" ry="7.5" fill="#9A5D30" stroke="#573114" stroke-width="1.8"/>' +
          '<circle cx="77" cy="12.5" r="1.6" fill="#1D1917"/>' +
          '<circle cx="85" cy="15" r="2.6" fill="#3D2212"/>' +
          '<path d="M68 8l-4-11m4 6l-7-3m9-1l2-10m-1 5l5-3" stroke="#573114" stroke-width="2.2" stroke-linecap="round"/>' +
        '</g>' +

        // === Lead Reindeer: RUDOLPH with glowing red nose! (x: 344..446) ===
        '<g transform="translate(344 26)">' +
          // Prancing legs
          '<path d="M22 46l-12 16M30 48l-4 18M56 44l12 14M62 42l16 6" stroke="#7A4824" stroke-width="4.2" stroke-linecap="round"/>' +
          // Tail
          '<path d="M14 32l-7-5" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"/>' +
          // Body & neck
          '<ellipse cx="42" cy="36" rx="26" ry="13" fill="#A66535" stroke="#573114" stroke-width="2"/>' +
          '<path d="M58 30l12-16" stroke="#A66535" stroke-width="11" stroke-linecap="round"/>' +
          // Red harness & golden jingle bells
          '<path d="M36 23l12 24" stroke="#C9242B" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="40" cy="31" r="3" fill="#F6C442"/><circle cx="44" cy="39" r="3" fill="#F6C442"/>' +
          // Head & antlers
          '<ellipse cx="75" cy="14" rx="11.5" ry="7.8" fill="#A66535" stroke="#573114" stroke-width="1.8"/>' +
          '<circle cx="77" cy="12.5" r="1.7" fill="#1D1917"/>' +
          '<path d="M68 8l-4-12m4 6l-7-3m9-1l2-11m-1 6l6-3" stroke="#573114" stroke-width="2.3" stroke-linecap="round"/>' +
          // RUDOLPH'S GLOWING RED NOSE!
          '<circle cx="87" cy="15" r="11" fill="#FF3B30" fill-opacity="0.34"/>' +
          '<circle cx="87" cy="15" r="6.5" fill="#FF3B30" fill-opacity="0.55"/>' +
          '<circle cx="87" cy="15" r="4" fill="#FF2D20" stroke="#99100A" stroke-width="1.2"/>' +
          '<circle cx="85.8" cy="13.8" r="1.2" fill="#FFFDF8"/>' +
        '</g>' +
      '</svg>';
    },

    // Cozy Santa popping up from bottom-right waving a jingle bell!
    santaPeek: function () {
      return '<svg class="santa-peek-svg" width="156" height="148" viewBox="0 0 160 152" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        // Red shoulders
        '<path d="M22 152c2-34 24-52 56-52s54 18 56 52H22z" fill="#C9242B" stroke="#751216" stroke-width="2.6"/>' +
        '<rect x="66" y="102" width="24" height="50" fill="#FFFDF8"/>' +
        // Waving right arm with golden jingle bell
        '<path d="M118 122c14-14 22-30 22-46" stroke="#C9242B" stroke-width="16" stroke-linecap="round"/>' +
        '<circle cx="140" cy="76" r="8" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="1.6"/>' +
        '<circle cx="140" cy="65" r="9" fill="#1F7344" stroke="#0F4024" stroke-width="1.8"/>' +
        '<g transform="translate(124 34)">' +
          '<circle cx="16" cy="18" r="11" fill="#F6C442" stroke="#99690A" stroke-width="2"/>' +
          '<path d="M8 21h16" stroke="#99690A" stroke-width="2"/>' +
          '<circle cx="16" cy="24" r="2.4" fill="#99690A"/>' +
          '<path d="M2 8l-5-3M30 8l5-3M16 2v-5" stroke="#F6C442" stroke-width="2.4" stroke-linecap="round"/>' +
        '</g>' +
        // Face & big fluffy beard
        '<circle cx="78" cy="74" r="26" fill="#FCD6BC" stroke="#B88463" stroke-width="2.2"/>' +
        '<path d="M48 78c0 28 13 42 30 42s30-14 30-42c-7 9-17 12-30 12s-23-3-30-12z" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M58 82c7-6 15-4 20 1 5-5 13-7 20-1-5 6-14 7-20 2-6 5-15 4-20-2z" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="1.8"/>' +
        // Joyful laughing mouth, rosy cheeks, merry eyes
        '<ellipse cx="78" cy="91" rx="6" ry="5" fill="#8C1D24"/>' +
        '<ellipse cx="61" cy="77" rx="5.5" ry="3.4" fill="#EA7B73" fill-opacity="0.76"/>' +
        '<ellipse cx="95" cy="77" rx="5.5" ry="3.4" fill="#EA7B73" fill-opacity="0.76"/>' +
        '<circle cx="78" cy="76" r="5.5" fill="#E36C64"/>' +
        '<path d="M62 67q5-5 10 0M84 67q5-5 10 0" stroke="#1D1917" stroke-width="3" stroke-linecap="round"/>' +
        // Hat + fluffy pom-pom
        '<path d="M49 56c4-25 26-36 47-29 14 4 21 15 24 26-14-6-22-3-30 4H49z" fill="#C9242B" stroke="#751216" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<rect x="46" y="48" width="64" height="13" rx="6.5" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="2"/>' +
        '<circle cx="121" cy="52" r="9" fill="#FFFDF8" stroke="#D5CFC4" stroke-width="2"/>' +
      '</svg>';
    }
  };
})();
