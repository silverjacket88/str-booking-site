import { BlogPost } from "@/lib/types";
import { getEasternDateString } from "@/lib/utils/weeklyRotation";

export const blogPosts: BlogPost[] = [
  {
    slug: "winter-in-the-smokies-whats-open",
    title: "Winter in the Smokies: What's Open, Snow Tubing & Christmas Lights",
    eyebrow: "Winter Guide",
    excerpt:
      "Which lights stay up into February, how snow tubing works, and what actually closes when the cold sets in - an honest winter guide.",
    readTime: "3 min read",
    publishedAt: "2026-12-25",
    heroImage:
      "https://images.unsplash.com/photo-1641933002278-6afabf74d394?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A smiling child sliding down a snowy hill on a snow tube",
    ctaGrid: true,
    ctaHeadline: "Cold outside, warm water waiting",
    ctaBody:
      "Spend the day on the lights and the tubing hill, then come back to a quiet cabin and a private hot tub. Each of our three Sevierville cabins has one.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Winter is when the Smokies slow down, light up, and - if you ask us - show off a little. If you're planning a cold-weather trip, the first question is always the same: what's actually open?",
      },
      { kind: "h2", text: "The Christmas lights" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Gatlinburg Winter Magic",
            pills: ["Through Feb 15, 2027", "Free", "Best on foot"],
            text: "Gatlinburg wraps its downtown in lights, and the Parkway stretch is very walkable - this is the \"park once and stroll\" option. In past years the city has also run a Trolley Ride of Lights on holiday evenings, so check gatlinburg.com to see if it's running this season.",
          },
          {
            name: "Pigeon Forge Winterfest Driving Tour of Lights",
            pills: ["Through Jan 31, 2027", "Free", "Self-guided"],
            text: "The drive-through counterpart: millions of lights along the Parkway and through town, seen from the warmth of your car. Download the route map before you go, start after dinner, and take it slow.",
          },
        ],
      },
      {
        kind: "p",
        label: "Drive or walk?",
        text: "Walk Gatlinburg, drive Pigeon Forge. You get both towns at their best.",
      },
      { kind: "h2", text: "Snow tubing in Gatlinburg" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Ober Gatlinburg (also called Ober Mountain)",
            pills: ["Tennessee's only ski area", "Timed sessions", "Weather permitting"],
            text: "Ober sits above Gatlinburg, and its tubing hill is the winter outing families ask us about most. The park makes its own snow, so the season usually runs from around late November into March. Daily slots are limited, so book ahead for weekends and holiday weeks, and check Ober's site the morning you go. There's also evening Cosmic Tubing with lights and music, and younger kids have age and height rules worth reading before you buy.",
          },
        ],
      },
      { kind: "h2", text: "What stays open, and what doesn't" },
      {
        kind: "p",
        text: "The Parkway towns don't close for winter. Most restaurants and attractions in Gatlinburg and Pigeon Forge keep going, but a few of the biggest names change their schedule after the holidays:",
      },
      {
        kind: "checklist",
        items: [
          {
            title: "Dollywood",
            text: "- Smoky Mountain Christmas runs through January 3, 2027. The park then closes until its new season in March.",
          },
          {
            title: "Anakeesta",
            text: "- open daily through January 10, 2027 (closed Christmas Day), then Friday through Sunday for the quiet part of winter.",
          },
          {
            title: "Dinner shows",
            text: "- the Christmas shows at Dolly Parton's Stampede and Pirates Voyage end January 3. Both usually take a winter break after that and come back on select dates in February, so check the calendar before you promise the kids.",
          },
          {
            title: "Christmas Day",
            text: "- runs quiet everywhere. Plan the big outings for the days around it.",
          },
        ],
      },
      {
        kind: "p",
        label: "And the national park?",
        text: "Open all year, and a quiet winter hike is one of the season's real pleasures. But Kuwohi Road and the Roaring Fork Motor Nature Trail close for the season, and Newfound Gap Road shuts whenever snow and ice move in.",
        relatedSlug: "smoky-mountains-winter-road-closures",
      },
      {
        kind: "p",
        note: true,
        text: "Dates here are for the 2026-27 season. Winter hours shift with the weather, so check each attraction's own site or call ahead before you build a day around it.",
      },
    ],
  },
  {
    slug: "smoky-mountains-winter-road-closures",
    title: "Smoky Mountains Winter Road Closures: What's Open and When Roads Reopen in 2027",
    eyebrow: "Winter Driving Guide",
    excerpt:
      "Which park roads stay open all winter, which are closed until spring, and the 2027 reopening dates - plus how to check before you drive.",
    readTime: "3 min read",
    publishedAt: "2026-12-25",
    heroImage:
      "https://images.unsplash.com/photo-1577572607485-9495899f429a?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A curving road through frost-covered trees in the Great Smoky Mountains",
    ctaCabinSlug: "take-me-to-the-river-cabin",
    ctaHeadline: "Stay closer to town when the high roads close",
    ctaBody:
      "Take Me To The River Cabin is about 15 minutes from downtown Gatlinburg and 6 minutes from the park's Greenbrier entrance.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Great Smoky Mountains National Park never closes for winter, but some of its roads do. The short version: the main roads stay open unless there's snow or ice, and the high, narrow, or gravel ones shut until spring.",
      },
      { kind: "h2", text: "Open all winter, weather permitting" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Newfound Gap Road (US 441)",
            pills: ["Gatlinburg to Cherokee", "Closes for snow and ice"],
            text: "The main road over the mountains. It has no seasonal closing date, but it's also the one most likely to shut on short notice, because it climbs so much higher than town.",
          },
          {
            name: "Little River Road",
            pills: ["Gatlinburg to Townsend side"],
            text: "The lower, river-level drive toward Townsend and Cades Cove, and a good winter choice when the high country is iced over.",
          },
          {
            name: "Cades Cove Loop Road",
            pills: ["11 miles", "Sunrise to sunset"],
            text: "Open every day in winter. The car-free Wednesdays only run from about May through September.",
          },
          {
            name: "Wear Cove, Upper Tremont & Cataloochee roads",
            pills: ["Year-round", "Narrow or gravel"],
            text: "Listed as open all year, but these are small roads. Upper Tremont and Cataloochee close for snow and ice, and storm damage from Hurricane Helene has kept cars out of part of upper Cataloochee.",
          },
        ],
      },
      { kind: "h2", text: "Closed for winter: 2027 reopening dates" },
      {
        kind: "timeline",
        items: [
          {
            label: "March 5, 2027",
            title: "Forge Creek Road",
            text: "The gravel road off Cades Cove Loop. Closes for the season after December 31, 2026.",
          },
          {
            label: "March 26, 2027",
            title: "Little Greenbrier Road",
            text: "The narrow gravel road to the old Little Greenbrier Schoolhouse.",
          },
          {
            label: "April 1, 2027",
            title: "Kuwohi Road (formerly Clingmans Dome Road)",
            text: "The road to the highest point in the park. Even after it opens, a spring cold snap can close it again.",
          },
          {
            label: "April 23, 2027",
            title: "Roaring Fork Motor Nature Trail",
            text: "The one-way loop near Gatlinburg that leads to the Grotto Falls trailhead. Rich Mountain Road and Parson Branch Road are due to open the same day.",
          },
          {
            label: "May 14, 2027",
            title: "Heintooga Ridge Road",
            text: "On the North Carolina side, off the Blue Ridge Parkway. The gravel road beyond it is still closed from Hurricane Helene, with no date set.",
          },
        ],
      },
      { kind: "h2", text: "Before you drive" },
      {
        kind: "qa",
        items: [
          {
            q: "How do I check if Newfound Gap Road is open today?",
            a: "Look at the park's current conditions page on nps.gov, or @SmokiesRoadsNPS on X, which posts openings and closings. The park's main phone line is (865) 436-1200.",
          },
          {
            q: "It's sunny in Gatlinburg. Does that mean the mountain roads are clear?",
            a: "No. The park warns that clear skies down low don't guarantee the same weather higher up. Check the road status even on a blue-sky morning.",
          },
          {
            q: "Can I drive to Kuwohi in winter?",
            a: "No. Kuwohi Road is closed until April 1, 2027. For winter mountain views, try Newfound Gap Road on a day when it's open.",
          },
          {
            q: "Do I need four-wheel drive to reach your cabins?",
            a: "It depends on the cabin and the weather. The roads to Chasing Sunset Cabin and The WTH Cabin are paved but have sharp switchbacks, so we recommend a 4WD or AWD vehicle in winter in case of snow or ice, and arriving in daylight on your first trip.",
          },
        ],
      },
      {
        kind: "p",
        label: "Planning the rest of the trip?",
        text: "Here's what's open in town, from the lights to snow tubing.",
        relatedSlug: "winter-in-the-smokies-whats-open",
      },
      {
        kind: "p",
        note: true,
        text: "Dates come from the National Park Service seasonal road schedule, last updated December 18, 2026. The park can change them for weather or repairs, so check nps.gov before you head out.",
      },
    ],
  },
  {
    slug: "best-breakfast-pancakes-smoky-mountains",
    title: "Best Breakfast & Pancakes in the Smokies: A Field Guide to the Great Pancake Debate",
    eyebrow: "Breakfast Guide",
    excerpt:
      "Ask where to get the best pancakes in the Smokies and you'll start an argument. Here are the six names that keep coming up, and how to pick yours.",
    readTime: "3 min read",
    publishedAt: "2026-12-25",
    heroImage:
      "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A stack of pancakes topped with blueberries on a wooden table",
    ctaGrid: true,
    ctaHeadline: "Save room for a slow morning after",
    ctaBody:
      "The best part of a pancake run is what comes next: nowhere to be, coffee on the porch, and the mountains doing their morning show.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Ask a room of Smoky Mountain travelers where to get the best pancakes and you won't get an answer - you'll get an argument, a friendly one, with regulars defending their favorite like family.",
      },
      {
        kind: "p",
        text: "It happens in the local groups constantly. One recent thread passed a hundred comments and settled absolutely nothing. So instead of a winner, here's the field: the names that come up again and again, and what each one does best.",
      },
      { kind: "h2", text: "Gatlinburg" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Pancake Pantry - the original",
            pills: ["Est. 1960", "7am-3pm", "Expect a line"],
            text: "Tennessee's first pancake specialty restaurant, on the Gatlinburg Parkway, and the place that started this whole debate. More than twenty kinds of pancakes, and a line out the door that's part of the experience. It was famously cash-only for years, but it now takes cards, Apple Pay, and Google Pay.",
          },
          {
            name: "Log Cabin Pancake House - the great divider",
            pills: ["Since 1976", "7am-2pm", "Free parking"],
            text: "No name splits a pancake thread like this one. Half the room swears it's the best breakfast in Gatlinburg; the other half had one off morning and never forgave it. It's a family-owned, hand-hewn log building on Airport Road with buttermilk pancakes, crepes, and all-you-can-eat biscuits and gravy. Try it and pick your side.",
          },
          {
            name: "Crockett's Breakfast Camp - the big breakfast",
            pills: ["7am-1pm", "Online waitlist", "Come hungry"],
            text: "A camp-style dining room built for appetites: thick pancakes, loaded skillets, and famous cinnamon rolls. This is the one we point hikers to before a long day in the park. Join the online waitlist before you leave and let the line work while you drive.",
          },
          {
            name: "Little House of Pancakes - the loyalists' pick",
            pills: ["East Parkway", "7am-2pm", "No fuss"],
            text: "A small, unpretentious spot about a mile from downtown that regulars defend with real passion. If your favorite breakfast place back home is the one nobody writes about, this will feel familiar in the best way.",
          },
        ],
      },
      { kind: "h2", text: "Pigeon Forge" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Reagan's House of Pancakes - for the whole crew",
            pills: ["7am-12:30pm", "Breakfast buffet", "Two locations"],
            text: "Reagan's answers the debate with abundance: a full buffet with pancakes, toppings, and a fruit bar, or a big menu if you'd rather order your own stack. With two spots on the Parkway, it's the easy call for a group that all wants something different.",
          },
          {
            name: "Sawyer's Farmhouse - the strawberry stack",
            pills: ["Family-owned", "Made from scratch", "Opens 7am"],
            text: "Fluffy, made-from-scratch pancakes with warm homemade syrup. The strawberry pancakes got a specific shout in that big thread. The original is on the Parkway, and there's now a second location on Wears Valley Road. Weekday closing can be as early as noon from January to March.",
          },
        ],
      },
      {
        kind: "p",
        text: "And a nod to the smaller spots. Flapjack's Pancake Cabin and the little diners along both Parkways have their own regulars, and half the fun of a Smokies trip is finding yours.",
      },
      { kind: "h2", text: "How to choose" },
      {
        kind: "checklist",
        items: [
          { title: "The classic experience, line and all:", text: "Pancake Pantry." },
          { title: "Usually a shorter wait:", text: "Log Cabin or Little House." },
          { title: "The biggest breakfast before a hike:", text: "Crockett's." },
          { title: "A crowd that can't agree:", text: "Reagan's." },
          { title: "The one a stranger insisted on by name:", text: "Sawyer's strawberry pancakes." },
        ],
      },
      {
        kind: "p",
        label: "How to beat the lines:",
        text: "every famous name here is busiest between about 8 and 10 on weekend mornings. Go at opening, go on a weekday, or use an online waitlist where there is one. Most of these kitchens close by early afternoon, so this is a start-the-day plan.",
      },
      {
        kind: "p",
        label: "Need dinner too?",
        text: "Barbecue, steaks, and trout are in our Gatlinburg restaurant guide.",
        relatedSlug: "where-to-eat-in-gatlinburg",
      },
      {
        kind: "p",
        note: true,
        text: "Hours are the ones each restaurant listed in December 2026. They shift with the season, especially at the smaller family-run spots, so check before you head out.",
      },
    ],
  },
  {
    slug: "where-to-see-bears-smoky-mountains",
    title: "Where to See Bears in the Smoky Mountains",
    eyebrow: "Wildlife Guide",
    excerpt:
      "About 1,900 black bears live in the park. Here's where to look, what time to go, and how to keep both you and the bear safe.",
    readTime: "3 min read",
    publishedAt: "2026-12-25",
    heroImage:
      "https://images.unsplash.com/photo-1588736474574-df2a4ac3bb5a?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A black bear resting in a grassy meadow with mountains behind it",
    ctaGrid: true,
    ctaHeadline: "Dawn works at home, too",
    ctaBody:
      "A quiet porch at first light is its own kind of lookout. Pick the cabin that fits your trip and spend your mornings close to the woods.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Seeing a black bear in the wild is the moment most Smokies trips turn into a story. Here's where we actually send guests to look.",
      },
      {
        kind: "p",
        text: "The park has roughly 1,900 black bears, about two per square mile, and the densest black bear population in the country. The secret is less about luck and more about timing: go early, go slow, and scan the edges of open fields.",
      },
      { kind: "h2", text: "Start with the classic" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Cades Cove",
            pills: ["11-mile one-way loop", "Sunrise to sunset", "Arrive early"],
            text: "This is the answer we give first. The loop circles a wide, open valley, and bears come out of the tree line to feed in the fields, most often in the first light of morning or the last hours before sunset. Drive slowly, scan the field edges and old orchard trees, and pull fully into a pull-off when you spot something. From about May through September, the loop is closed to cars all day on Wednesdays so walkers and cyclists can have it to themselves.",
          },
        ],
      },
      { kind: "h2", text: "Close to Gatlinburg" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Cherokee Orchard Road",
            pills: ["Quiet park road", "Short hop from downtown"],
            text: "This is the way in to Roaring Fork, and it's worth taking slowly in its own right. Drive it at dawn or dusk and keep your eyes on the woods at the road's edge.",
          },
          {
            name: "Roaring Fork Motor Nature Trail",
            pills: ["5.5-mile one-way loop", "Closed in winter", "Opens April 23, 2027"],
            text: "A narrow, winding, wooded loop where the park says black bears are often seen. It's a seasonal road, scheduled to run April 23 through November 28 in 2027. Coming in winter? Go to Cades Cove instead, which stays open year-round, weather permitting.",
          },
        ],
      },
      { kind: "h2", text: "The quieter option" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Cataloochee Valley",
            pills: ["North Carolina side", "Narrow gravel road", "Known for elk"],
            text: "The valley most visitors never reach, which is the appeal. It's best known for elk, but bears live here too. Go in the early morning or evening. One caution: Hurricane Helene damaged the road, and recent reports say cars still can't reach the upper valley, so check the park's road status before making the long drive.",
          },
        ],
      },
      { kind: "h2", text: "What time of year is best?" },
      {
        kind: "p",
        text: "The park says bear activity is especially high from May through August, and fall is busy too, as bears feed hard ahead of winter. They usually settle into dens between late October and mid-December. But Smokies bears sleep lightly, and a warm spell can bring one out for a wander. Sightings slow down in winter; they don't stop.",
      },
      { kind: "h2", text: "The part that keeps bears wild" },
      {
        kind: "checklist",
        items: [
          {
            title: "Stay at least 50 yards away.",
            text: "That's half a football field, and getting closer on purpose is illegal in the park. Watch from the car, use a pull-off, and bring binoculars or a zoom lens.",
          },
          {
            title: "Never feed a bear or leave food out.",
            text: "Locals put it plainly: a fed bear is a dead bear. Once a bear learns that people mean food, it loses its fear of them, and that often ends with the bear being put down.",
          },
          {
            title: "If you meet one on a trail, stay calm and give it room.",
            text: "Never run or turn your back. If it follows you, change direction. If it keeps following, stand your ground and shout. If a black bear attacks, the park's advice is to fight back, not play dead.",
          },
          {
            title: "Keep the dog home from the trail.",
            text: "Dogs aren't allowed on most park trails, and they're involved in most incidents between people and black bears.",
          },
        ],
      },
      {
        kind: "p",
        note: true,
        text: "Road seasons, closures, and bear activity all shift with the weather. Check the park's current conditions page and bear safety advice on nps.gov the morning you head out.",
      },
    ],
  },
  {
    slug: "anakeesta-hours-seasons-tickets",
    title: "Anakeesta, Explained: Hours, Seasons, Tickets & How a Visit Works",
    eyebrow: "Attraction Guide",
    excerpt:
      "Is Anakeesta open in winter, what does a ticket include, and what costs extra? The practical guide we wish someone had handed us the first time.",
    readTime: "3 min read",
    publishedAt: "2026-12-25",
    heroImage:
      "https://images.unsplash.com/photo-1641489193352-0fbe8fc64235?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A rope bridge looking out over the Smoky Mountains near Gatlinburg",
    ctaGrid: true,
    ctaHeadline: "End the day above it all",
    ctaBody:
      "Come back down to a hot tub and game room of your own. Take Me To The River Cabin is the closest of our three, about 15 minutes from downtown Gatlinburg.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Anakeesta is the one Gatlinburg attraction almost every guest asks us about. It's a mountaintop park 600 feet above downtown, with treetop walks, gardens, play areas, dining, and big Smokies views spread across more than 90 acres.",
      },
      {
        kind: "p",
        text: "You can't drive up. Every visit starts with a ride from 576 Parkway, and one ticket covers your whole day.",
      },
      { kind: "h2", text: "The questions we hear most" },
      {
        kind: "qa",
        items: [
          {
            q: "Is Anakeesta open year-round?",
            a: "Mostly, but not every day. This winter it's open daily through January 10, 2027, except Christmas Day. After that it runs Friday through Sunday, 10am to 8pm, plus Martin Luther King Jr. Day on January 18. Hours are set date by date, so check the calendar on anakeesta.com for your exact day.",
          },
          {
            q: "Can we just walk up and buy tickets?",
            a: "Yes, at the booth at 576 Parkway. But on busy days the park can pause same-day sales when it reaches capacity, so buying online ahead is the safer choice in summer, fall color season, and the holidays.",
          },
          {
            q: "Are there any discounts?",
            a: "Anakeesta lists AAA, military, and Sevier County local discounts, but only on single-day tickets bought in person at the booth. Groups of 20 or more can ask about group pricing.",
          },
          {
            q: "Can we leave and come back the same day?",
            a: "Yes. Admission is good all day, so you can ride up in the morning, have lunch in town, and head back up for sunset.",
          },
          {
            q: "Where do we park?",
            a: "Anakeesta doesn't have its own parking. Use one of the city or private lots near the Parkway and walk to the base.",
          },
          {
            q: "What happens if it rains?",
            a: "Most of the park runs in rain, snow, and light wind. Storms and high wind can pause the rides. If they're closed for more than an hour after you've entered, the park offers a return voucher - ask at the ticket booth the same day.",
          },
        ],
      },
      { kind: "h2", text: "The ride up" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Crystal Express Gondola",
            pills: ["New in 2026", "About 4 minutes", "Fits strollers"],
            text: "Enclosed cabins with glass walls and floors, which replaced the original Chondola. The views start before you even arrive, and it's the comfortable choice in cold or wet weather.",
          },
          {
            name: "Ridge Rambler",
            pills: ["Guided vehicle", "Included"],
            text: "Prefer to keep your feet closer to the ground? The Ridge Rambler carries guests up the mountain road instead. Both rides are included with admission, and you can mix them.",
          },
        ],
      },
      { kind: "h2", text: "What's included, and what's extra" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Included with admission",
            pills: ["Treetop Skywalk", "AnaVista Tower", "Vista Gardens", "Play areas"],
            text: "The Skywalk's 16 hanging bridges, the 86 steps up AnaVista Tower for a 360-degree view, the gardens, and the kids' play areas.",
          },
          {
            name: "Sold separately",
            pills: ["Astra Lumina", "Dueling zipline", "Mountain coasters", "Gem mining"],
            text: "Astra Lumina, the after-dark walk through light and sound, uses timed entry and can sell out. The zipline and the two coasters, Hellbender and Rail Runner, are add-ons too.",
          },
        ],
      },
      {
        kind: "p",
        label: "What about the fireflies?",
        text: "The Firefly Experience lights up the park after dark from summer into fall, and it's due back in 2027.",
        relatedSlug: "anakeesta-firefly-experience",
      },
      { kind: "h2", text: "When to go" },
      {
        kind: "p",
        text: "Plan on three to five hours. Arrive before noon if you can, since holiday lines are usually longest between noon and 3pm, and an early start means a quieter Skywalk. The other sweet spot is late afternoon: ride up, have dinner at the top, and watch the lights of Gatlinburg come on below you. Bring a layer either way, because it's cooler up top than on the Parkway.",
      },
      {
        kind: "p",
        note: true,
        text: "Hours, prices, and add-ons change with the season. Check anakeesta.com for your exact date before you build a day around it.",
      },
    ],
  },
  {
    slug: "rainy-day-gatlinburg-pigeon-forge",
    title: "Rainy Day in Gatlinburg & Pigeon Forge: The Smokies Backup Plan",
    eyebrow: "Rainy Day Guide",
    excerpt:
      "A washed-out forecast isn't a lost day. Here's where we send guests when it rains, from the aquarium to a museum with 20,000 salt and pepper shakers.",
    readTime: "3 min read",
    publishedAt: "2026-12-25",
    heroImage:
      "https://images.unsplash.com/photo-1577896849786-738ed6c78bd3?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A smiling family playing a board game together indoors",
    ctaGrid: true,
    ctaHeadline: "Come ride out the weather with us",
    ctaBody:
      "Game rooms for the rematch, hot tubs for the rain watchers, and room for everyone to spread out. All three cabins have both.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Rain happens in the Smokies - it's part of how the mountains stay this green. When the trails turn to mud, some guests panic and some guests pivot. The ones who pivot usually have a wonderful day.",
      },
      { kind: "h2", text: "Start with the aquarium" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Ripley's Aquarium of the Smokies",
            pills: ["Downtown Gatlinburg", "Fully indoors", "2-3 hours"],
            text: "The rainy-day anchor. A moving walkway carries you through an underwater tunnel while sharks and sea turtles drift overhead, and little kids can crawl through a tunnel and pop up beside the penguins. Go early: on a wet day, every family in town has the same idea by noon.",
          },
        ],
      },
      { kind: "h2", text: "Make a small detour everyone talks about" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Salt and Pepper Shaker Museum",
            pills: ["$3 adults", "Kids 12 & under free", "Under an hour"],
            text: "More than 20,000 sets of salt and pepper shakers from around the world, in Winery Square on Gatlinburg's east side. Your admission counts toward a set in the gift shop. Winter hours are short: 10am to 2pm daily from January 1 to March 12, 2027.",
          },
          {
            name: "Ole Smoky Candy Kitchen",
            pills: ["Downtown Gatlinburg", "Fresh taffy"],
            text: "Stand at the window and watch the taffy machine pull and fold, then walk in for a bag. It's a small, unhurried pleasure, and it pairs well with a wander through the shops while the rain passes.",
          },
        ],
      },
      { kind: "h2", text: "Play it out on the Parkway" },
      {
        kind: "p",
        text: "Both towns are lined with indoor mini-golf, arcades, mirror mazes, and laser tag, and rainy afternoons are exactly what they're built for. Let the kids pick one - giving them the choice turns a weather delay into a highlight. If the rain is light, some mountain coasters keep running, but each one sets its own weather rules, so call first.",
        relatedSlug: "new-family-fun-pigeon-forge",
      },
      { kind: "h2", text: "End the day with dinner and a show" },
      {
        kind: "venueGroup",
        items: [
          {
            name: "Dolly Parton's Stampede",
            pills: ["Pigeon Forge", "Four-course meal", "Book ahead"],
            text: "A four-course feast while horses thunder around the arena.",
          },
          {
            name: "Pirates Voyage",
            pills: ["Pigeon Forge", "Four-course meal", "Book ahead"],
            text: "Pirate crews battle across an indoor lagoon while you eat, with sea lions and acrobatics along the way.",
          },
        ],
      },
      {
        kind: "p",
        label: "Two honest notes:",
        text: "dinner shows are big, joyful, and loud. For a sound-sensitive little one, bring ear protection or save it for another trip. And both shows usually take a break in January and return on select dates in February, so check the calendar first.",
      },
      { kind: "h2", text: "Or don't go anywhere at all" },
      {
        kind: "p",
        text: "Mountain rain often moves through by afternoon, so check the forecast again after breakfast before you rearrange everything. And if it settles in? Some of our guests end up liking the slow day best. A game-room tournament, a soak in the hot tub, a long movie with nowhere to be - that's a vacation day too, just a quieter one.",
      },
      {
        kind: "p",
        note: true,
        text: "Hours and prices change with the season, so check each place's own site or call ahead before you go.",
      },
    ],
  },
  {
    slug: "best-time-to-visit-smoky-mountains",
    title: "The Best Time to Visit the Smoky Mountains: A Season-by-Season Guide",
    eyebrow: "Local Timing Guide",
    excerpt:
      "Wildflowers in spring, tubing in summer, Dollywood lit up for Christmas, quiet trails in January - here's what each season actually looks like, so you can pick the trip you actually want.",
    readTime: "5 min read",
    publishedAt: "2026-12-13",
    heroImage:
      "https://images.unsplash.com/photo-1516117172878-fd2c41f4a759?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "Sunset light over layered Smoky Mountain ridgelines",
    ctaGrid: true,
    ctaHeadline: "Whichever season you pick, there's a cabin for it",
    ctaBody:
      "A hot tub for chilly December nights, a riverbank for July, a porch for leaf season - browse all three and match the cabin to the trip.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "\"When should we come?\" is really several different questions - do you want wildflowers or waterfalls, tubing or Christmas lights, a quiet week or a festival weekend. There's no single best time to visit the Smokies, but there is a best time for the trip you're actually trying to take.",
      },
      {
        kind: "timeline",
        items: [
          {
            label: "Spring (March-May)",
            title: "Wildflowers, waterfalls, and spring break crowds",
            text: "Spring is when the park's waterfalls run fullest from snowmelt and rain, and wildflowers start carpeting the lower trails. Dollywood typically reopens for its new season in mid-March, which is also when spring break travel picks up - book early if you're coming the weeks around it. Weather swings widely this time of year, so pack for both 70-degree afternoons and chilly mornings.",
          },
          {
            label: "Summer (June-August)",
            title: "Tubing, long days, and peak hiking season",
            text: "This is the park's busiest season and for good reason - long daylight hours, warm water for tubing on the Little River, and every trail and overlook open and accessible. Afternoon thunderstorms are common, so mornings are the better window for hiking. It's also prime time for Dollywood's Splash Country water park if the group wants a day off the trails.",
          },
          {
            label: "Fall & Halloween (September-early November)",
            title: "Foliage season, plus pumpkins and haunted attractions",
            text: "Color rolls downhill over about six weeks - see our fall foliage timing guide for exactly when to book for your elevation of choice. Dollywood runs its Harvest Festival with Great Pumpkin LumiNights through the end of October, and Gatlinburg's haunted attractions (Ripley's Haunted Adventure, Mysterious Mansion) are open for anyone wanting a Halloween-season scare between hikes.",
          },
          {
            label: "Thanksgiving week",
            title: "A quieter week between two busy seasons",
            text: "By Thanksgiving, the park's holiday lights are usually already up but the big Christmas-week crowds haven't arrived yet - a good window if you want festive without packed. Just know that restaurant waits and attraction hours shift around the holiday itself, so check ahead for Thanksgiving Day specifically.",
          },
          {
            label: "Christmas & New Year's",
            title: "Dollywood's Smoky Mountain Christmas and Gatlinburg's Winter Magic",
            text: "Dollywood's Smoky Mountain Christmas runs from early November through early January with millions of lights across the park. In town, Gatlinburg's Winter Magic kicks off in early November with lights that stay up into mid-February. Expect holiday-week crowds and book cabins well in advance if you want to be here for Christmas or New Year's itself.",
          },
          {
            label: "January & February",
            title: "Quiet trails, snow tubing, and lights that stay up",
            text: "The crowds thin out once the holidays end, but Gatlinburg's lights stay up into mid-February and Pigeon Forge's driving tour runs through the end of January. Snow tubing at Ober is in full swing. The trade-offs: Dollywood is closed until March, a few high park roads are shut until spring, and Newfound Gap Road closes when it snows.",
            relatedSlug: "winter-in-the-smokies-whats-open",
          },
        ],
      },
      {
        kind: "p",
        note: true,
        text: "Exact event dates shift year to year - we'll keep this updated, but always double-check current dates for Dollywood events and Gatlinburg's festival calendar before you lock in a trip built around them.",
      },
    ],
  },
  {
    slug: "toughest-hikes-smoky-mountains",
    title: "The Smokies' Toughest Hikes (For When Easy Isn't the Point)",
    eyebrow: "Trail Guide",
    excerpt:
      "Our family hikes post is for an easy afternoon. These four are for the opposite end of the spectrum - real mileage, real elevation gain, and what to know before you start.",
    readTime: "6 min read",
    publishedAt: "2026-12-10",
    heroImage:
      "https://images.unsplash.com/photo-1781312993981-fbb6843bb21f?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A rocky ridge trail leading toward a distant mountain summit",
    ctaCabinSlug: "chasing-sunset-cabin",
    ctaHeadline: "Start before sunrise, chase the sunset home",
    ctaBody:
      "These are full-day hikes. Chasing Sunset Cabin's porch is exactly where you want to land after one, hot tub included.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Our family hikes post is for an easy afternoon with kids in tow. These four are for the opposite end of the spectrum - real distance, real elevation gain, and trails that reward hikers who come prepared rather than casual.",
      },
      {
        kind: "trailCards",
        items: [
          {
            name: "Mount LeConte via Alum Cave Trail",
            pills: ["~11 miles round trip", "~2,800 ft gain", "Strenuous"],
            text: "The classic route up one of the park's highest peaks, usually 5-7 hours round trip. Alum Cave Bluffs, about 4.4 miles round trip on its own, makes a solid shorter turnaround if you're not going all the way to the summit. Go the distance and you'll find LeConte Lodge near the top - a rustic, no-electricity lodge that books out roughly a year in advance.",
          },
          {
            name: "Charlies Bunion via the Appalachian Trail",
            pills: ["~8 miles round trip", "~1,640 ft gain", "Strenuous"],
            text: "Starting from Newfound Gap, this route follows the Appalachian Trail out to a rocky outcrop with sweeping views back toward the park. It's a serious day hike, but one of the more straightforward ways to say you've hiked a stretch of the AT.",
          },
          {
            name: "Ramsey Cascades",
            pills: ["~8 miles round trip", "~2,200 ft gain", "Strenuous"],
            text: "The trail to the tallest waterfall in the park - about 90-100 feet - and the steady climb makes it a genuine workout even before the final mile, which turns steep, rocky, and root-covered on the approach to the falls. Dogs and bikes aren't allowed on this one.",
          },
          {
            name: "Chimney Tops",
            pills: ["~4 miles round trip", "~1,400 ft gain", "Steep for its length"],
            text: "The shortest trail on this list but don't let that fool you - it's a steep climb packed into a short distance. Worth knowing before you go: the final pinnacle has been closed since the 2016 wildfire and remains closed today. The park built a new overlook short of the old summit, which is now the official end of the trail.",
          },
        ],
      },
      {
        kind: "p",
        label: "Before you go:",
        text: "Cell service is unreliable to nonexistent on all four of these trails, so download maps ahead of time and tell someone your plan. Start early - afternoon thunderstorms are common, especially in summer, and these are long enough days that an early start matters. And check the park's current trail conditions page before you commit: trails in this park do close for storm damage and rehab work from time to time, sometimes for months, so it's worth a quick check the week of your hike.",
      },
      {
        kind: "p",
        note: true,
        text: "Looking for something shorter with the family? Our family hikes near Sevierville post covers four easier trails, no technical climbing required.",
      },
    ],
  },
  {
    slug: "cosby-tn-quiet-smokies-entrance",
    title: "Cosby, TN: The Smokies' Other Quiet Entrance",
    eyebrow: "Day Trip Guide",
    excerpt:
      "No crowds, a genuinely good waterfall hike, and a drive most visitors never make. Here's what's worth the detour to Cosby.",
    readTime: "4 min read",
    publishedAt: "2026-12-03",
    heroImage:
      "https://images.unsplash.com/photo-1595206824341-35200e6ed939?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A quiet waterfall tumbling through a green forest",
    ctaCabinSlug: "take-me-to-the-river-cabin",
    ctaHeadline: "A creekside hike, then a creekside porch",
    ctaBody:
      "Take Me To The River Cabin is an easy drive from the Cosby side of the park - come back from Hen Wallow Falls to your own stretch of water.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Mention Cosby to most Gatlinburg visitors and you'll get a blank look. It sits on the park's northeastern edge, reached by its own quiet entrance off TN-32 rather than through downtown Gatlinburg - plan on an extra 20-30 minutes past Gatlinburg to get there, and you'll have one of the park's better waterfall hikes with a fraction of the crowds.",
      },
      {
        kind: "venueGroup",
        category: "What to do",
        items: [
          {
            name: "Hen Wallow Falls via Gabes Mountain Trail",
            pills: ["~4.4 miles round trip", "90-ft waterfall", "Fewer crowds"],
            text: "The main reason to make the drive: a roughly 4.4-mile round-trip hike from the Cosby Campground to a 90-foot waterfall, on a trail that sees a fraction of the traffic you'd find on the Gatlinburg side of the park.",
          },
          {
            name: "Cosby Campground & Picnic Area",
            pills: ["Trailhead", "Shaded picnic sites"],
            text: "The starting point for Gabes Mountain Trail and several other backcountry routes, with a shaded picnic area if you'd rather just bring lunch and sit by the creek than hike.",
          },
          {
            name: "The drive in on TN-32",
            pills: ["Scenic", "Quiet"],
            text: "No traffic lights, no outlet malls - just a winding mountain road in through farmland and forest. It's a different first impression of the Smokies than the Parkway strip, and part of why this side of the park feels so different.",
          },
        ],
      },
      {
        kind: "p",
        note: true,
        text: "Cosby and Townsend are the park's two low-key entrances - opposite sides of the Smokies, same quiet-trails, fewer-crowds appeal. If Cosby's hike leaves you wanting more of the same, our Townsend guide covers the other side.",
      },
    ],
  },
  {
    slug: "townsend-tn-quiet-side-of-the-smokies",
    title: "Townsend, TN: The Quiet Side of the Smokies",
    eyebrow: "Day Trip Guide",
    excerpt:
      "No traffic lights, no taffy shops - just Cades Cove, a five-star cave, and a river made for tubing. Here's why Townsend is worth the drive from your cabin.",
    readTime: "5 min read",
    publishedAt: "2026-11-26",
    heroImage:
      "https://images.unsplash.com/photo-1661288407022-a6a9e94d4da6?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A quiet country road along Cades Cove with Smoky Mountain views",
    ctaCabinSlug: "chasing-sunset-cabin",
    ctaHeadline: "A quieter home base for your Townsend day",
    ctaBody:
      "Make a day of Townsend, then come back to mountain views, a private hot tub, and the sunset at Chasing Sunset Cabin.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Townsend sits on the quiet side of the park - no traffic lights, no mini-golf, no taffy machines in the window. If Pigeon Forge and Gatlinburg start to feel like a lot, it's about a 30-40 minute drive from Sevierville and worth the trip.",
      },
      {
        kind: "venueGroup",
        category: "What to do",
        items: [
          {
            name: "Cades Cove (via the Townsend entrance)",
            pills: ["11-mile loop", "Less traffic this way"],
            text: "The same 11-mile loop road everyone drives for wildlife and early-settler history, but entering from the Townsend side means less backed-up traffic before you even reach the loop. Closed to cars all day on Wednesdays from about May through September, for cyclists and walkers.",
            relatedSlug: "where-to-see-bears-smoky-mountains",
          },
          {
            name: "Tuckaleechee Caverns",
            pills: ["AAA Five-Star", "3 miles from downtown"],
            text: "Tennessee's only AAA Five-Star cave attraction, about 3 miles from downtown Townsend. Guided tours walk through chandelier and totem-pole rock formations, well below the summer heat.",
          },
          {
            name: "Little River & the Townsend Wye",
            pills: ["Tubing", "Swimming"],
            text: "Where the Little River and Middle Prong meet - smooth rock shelves, cool water, and Townsend's classic summer tubing and swimming spot, just inside the park boundary.",
          },
        ],
      },
      {
        kind: "p",
        label: "Worth knowing before you go:",
        text: "Townsend has far fewer restaurants and shops than Pigeon Forge or Gatlinburg, so it's more of a day-trip stop than a full day - pair a morning at Tuckaleechee with an afternoon driving Cades Cove.",
      },
      {
        kind: "p",
        note: true,
        text: "If Townsend's pace is what you're after, Cosby - the park's other low-key entrance, on the opposite side near Gatlinburg - has the same kind of quiet trails and far fewer crowds.",
      },
    ],
  },
  {
    slug: "wears-valley-tn-things-to-do",
    title: "Wears Valley, TN: Ziplines, Horses, and the Valley Between Pigeon Forge and Townsend",
    eyebrow: "Local Area Guide",
    excerpt:
      "Open farmland, mountain views, and none of the Parkway traffic - here's what to do in the valley locals call one of the Smokies' best-kept secrets.",
    readTime: "5 min read",
    publishedAt: "2026-11-19",
    heroImage:
      "https://images.unsplash.com/photo-1780728955928-2d5542bdf0cb?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A farm valley between forested mountain ridges at sunset",
    ctaCabinSlug: "the-wth-cabin",
    ctaHeadline: "A big, quiet base for your valley days",
    ctaBody:
      "The WTH Cabin sleeps 12, with mountain views, a hot tub, and a game room to come back to. Pigeon Forge is about 30-35 minutes away.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Wears Valley sits between Pigeon Forge and Townsend, and it's often called one of the Smokies' best-kept secrets - open farmland, mountain views, and almost none of the Parkway traffic.",
      },
      {
        kind: "venueGroup",
        category: "What to do",
        items: [
          {
            name: "Wears Valley Zipline Adventures",
            pills: ["Long course", "Half-day"],
            text: "One of the longer zipline courses in the area, strung across the valley's hillsides - a solid half-day activity that doesn't require a park entrance.",
          },
          {
            name: "CLIMB Works Smoky Mountains",
            pills: ["Zipline", "Aerial bridges"],
            text: "Zipline and aerial-bridge courses through the treetops, with off-road sections for a different pace than a straight zip run.",
          },
          {
            name: "Horseback riding",
            pills: ["Harper Bros. Mountain", "Waldens Creek Stables"],
            text: "Harper Bros. Mountain and Waldens Creek Stables both run guided trail rides in the area - a few outfits even let you ride into the national park itself.",
          },
        ],
      },
      {
        kind: "p",
        note: true,
        text: "Wears Valley is mostly cabins and open land rather than restaurants and shops, so it's best paired with a day in Pigeon Forge or Townsend rather than visited on its own.",
      },
    ],
  },
  {
    slug: "things-to-do-pigeon-forge-gatlinburg",
    title: "The Best Things to Do in Pigeon Forge & Gatlinburg (Beyond the Cabin)",
    eyebrow: "Attractions Guide",
    excerpt:
      "From go-kart tracks and mountain coasters to Dollywood and the spots only locals bother with - here's how to fill the days between hikes.",
    readTime: "6 min read",
    publishedAt: "2026-11-12",
    heroImage:
      "https://images.unsplash.com/photo-1786352500091-8c03c5caf7f3?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A mountain coaster cart overlooking Smoky Mountain ridgelines",
    ctaCabinSlug: "take-me-to-the-river-cabin",
    ctaHeadline: "Home base for your Pigeon Forge days",
    ctaBody:
      "Take Me To The River Cabin keeps you close enough to The Island and Dollywood for an easy drive, with a quiet riverbank to come back to afterward.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Hiking and cabin time are the whole point of a Smokies trip, but everyone needs a rain day or a change of pace. Here's how we'd spend it, grouped by what you're actually after.",
      },
      {
        kind: "p",
        label: "Raining today?",
        text: "Start with our indoor picks instead.",
        relatedSlug: "rainy-day-gatlinburg-pigeon-forge",
      },
      {
        kind: "venueGroup",
        category: "Thrills for the kids",
        items: [
          {
            name: "The Track",
            pills: ["Wild Woody coaster", "Karts by age/height"],
            text: "Home to Wild Woody, a three-story wooden go-kart and coaster hybrid, plus several kart tracks sorted by age and height so younger kids aren't stuck in the parking lot.",
          },
          {
            name: "Adventure Raceway",
            pills: ["3-story spiral", "Bumper boats"],
            text: "An elevated wooden track with a three-story spiral, bumper boats, and karts that stay open into the evening.",
          },
          {
            name: "Mountain coasters",
            pills: ["Gravity-powered", "5+ in the area"],
            text: "Pigeon Forge and Gatlinburg are covered in them: the Smoky Mountain Alpine Coaster and Rocky Top Mountain Coaster in Pigeon Forge, Ripley's Mountain Coaster and Moonshine Mountain Coaster in Gatlinburg, and SkyLand Ranch's coaster and canopy walks in Sevierville. Each one is a slightly different ride down the hillside.",
          },
        ],
      },
      {
        kind: "venueGroup",
        category: "The big-name attractions",
        items: [
          {
            name: "Dollywood",
            pills: ["160 acres", "50+ rides & shows"],
            text: "160 acres of rides, shows, and the Wildwood Grove family area, plus the separate Splash Country water park next door - worth a full day on its own.",
          },
          {
            name: "Anakeesta",
            pills: ["Mountaintop gondola", "6 attractions, 1 ticket"],
            text: "A gondola ride up a Gatlinburg mountainside to six attractions under one ticket, including the Treetop Skywalk and AnaVista Tower.",
            relatedSlug: "anakeesta-hours-seasons-tickets",
          },
          {
            name: "The Island in Pigeon Forge",
            pills: ["Free to walk", "200ft Ferris wheel"],
            text: "Free to walk around - 40-plus shops, bumper cars, an arcade, the Alcatraz East Crime Museum, and the 200-foot Great Smoky Mountain Wheel lit up after dark.",
          },
        ],
      },
      {
        kind: "venueGroup",
        category: "Only the locals bother with",
        items: [
          {
            name: "Greenbrier",
            pills: ["Quiet park entrance", "Swimming holes"],
            text: "A quieter entrance to the national park about 6 miles from Gatlinburg, with swimming holes and trailheads (Porters Creek, Ramsey Cascades) that stay far less crowded than Cades Cove.",
          },
          {
            name: "Wears Valley",
            pills: ["Low-key", "No Parkway traffic"],
            text: "The low-key valley between Pigeon Forge and Townsend - open farmland and mountain views without the Parkway traffic.",
          },
          {
            name: "Metcalf Bottoms & Tremont",
            pills: ["Picnic & wading"],
            text: "Peaceful, easy-to-reach picnic and wading spots inside the park that most first-time visitors drive right past.",
          },
        ],
      },
      {
        kind: "p",
        note: true,
        text: "Dollywood and Anakeesta both require tickets and shift their hours seasonally, so it's worth checking each park's own site before you build a day around one.",
      },
    ],
  },
  {
    slug: "where-to-eat-in-gatlinburg",
    title: "Where to Eat in Gatlinburg - A Local's Restaurant Guide",
    eyebrow: "Restaurant Guide",
    excerpt:
      "Pancakes, pit barbecue, tableside steaks, and trout dinners - here's where we actually send guests when they ask where to eat on the Parkway.",
    readTime: "6 min read",
    publishedAt: "2026-11-05",
    heroImage:
      "https://images.unsplash.com/photo-1755207143391-2b51278bbfe0?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "The Gatlinburg Parkway lined with shops and restaurants on a sunny day",
    ctaCabinSlug: "chasing-sunset-cabin",
    ctaHeadline: "Dinner in town, quiet back at the cabin",
    ctaBody:
      "Chasing Sunset Cabin is about 18 miles from Gatlinburg - close enough for dinner in town, far enough for a quiet sunset from the hot tub.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "The Parkway has one of the highest concentrations of restaurants per block of anywhere in the Smokies - which is great until you're standing on the sidewalk trying to pick one. Here's where we actually send guests, organized by what you're in the mood for.",
      },
      {
        kind: "venueGroup",
        category: "Pancake houses",
        items: [
          {
            name: "Pancake Pantry",
            pills: ["Est. 1960", "Expect a line"],
            text: "Tennessee's original pancake house, and the one that started the Parkway's whole pancake-house reputation. Weekend mornings mean a line out the door. Once famously cash-only, it now takes cards.",
          },
          {
            name: "Log Cabin Pancake House",
            pills: ["Since 1976", "Shorter wait", "Free parking"],
            text: "A reliable second option on Airport Road, known for classics like French toast and chocolate-chip pancakes, usually without the same wait as the Pantry.",
          },
        ],
      },
      {
        kind: "p",
        text: "Serious about breakfast? We compared six pancake houses across Gatlinburg and Pigeon Forge.",
        relatedSlug: "best-breakfast-pancakes-smoky-mountains",
      },
      {
        kind: "venueGroup",
        category: "Pit barbecue",
        items: [
          {
            name: "Bennett's Pit Bar-B-Que",
            pills: ["Kid-friendly", "Arcade on-site"],
            text: "Slow-smoked meats with a full arcade and play area attached, which makes it an easy pick with kids in tow.",
          },
          {
            name: "Calhoun's",
            pills: ["Riverside patio", "Groups"],
            text: "Award-winning baby back ribs and a patio on the river - a good call for a bigger group that can't agree on one thing.",
          },
        ],
      },
      {
        kind: "venueGroup",
        category: "Steak & trout",
        items: [
          {
            name: "The Peddler Steakhouse",
            pills: ["Est. 1976", "Tableside cart", "Salad bar"],
            text: "The Parkway's best-known steakhouse. A peddler wheels a cart tableside so you pick your own cut, and the salad bar is as much a draw as the steak. The building itself dates to 1958.",
          },
          {
            name: "Smoky Mountain Trout House",
            pills: ["Open 3-9pm", "45+ years"],
            text: "Rainbow trout and seafood, served for more than 45 years. Opens at 3pm, which makes it a solid choice for a later dinner after a full day in the park.",
          },
        ],
      },
      {
        kind: "p",
        note: true,
        text: "Hours and open days shift with the season, especially at the smaller, family-run spots - worth a quick call before you walk down.",
      },
      {
        kind: "p",
        label: "One more stop for the sweet tooth:",
        text: "Ole Smoky Candy Kitchen has been pulling salt water taffy on the Parkway since 1950 - you can watch it happen through the window before you buy a bag.",
      },
    ],
  },
  {
    slug: "when-to-see-fall-foliage-smoky-mountains",
    title: "When to See Fall Foliage in the Smoky Mountains - A Local Timing Guide",
    eyebrow: "Local Timing Guide",
    excerpt:
      "The honest answer to \"what's the best weekend for color\" depends on how high up you go. Here's how it rolls downhill over six weeks - and which weekend to book.",
    readTime: "4 min read",
    publishedAt: "2026-10-29",
    heroImage:
      "https://images.unsplash.com/photo-1793129074330-68112ecc73ab?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "Autumn trees in red and gold overlooking the Smoky Mountains",
    ctaCabinSlug: "take-me-to-the-river-cabin",
    ctaHeadline: "See peak color from the riverbank",
    ctaBody:
      "Take Me To The River Cabin sits right where the valley color peaks last - book late October into early November and watch it from your own bank.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "\"When's the best weekend for fall colors?\" is the question we get more than any other, and the honest answer is: it depends on how high up you go.",
      },
      {
        kind: "p",
        text: "The Smokies have one of the longest, most drawn-out color seasons in the country, precisely because the park's elevation ranges from about 875 feet to 6,643 feet at Kuwohi (formerly Clingmans Dome). Color doesn't arrive all at once - it rolls downhill over roughly six weeks.",
      },
      {
        kind: "timeline",
        items: [
          {
            label: "Mid-to-late September",
            title: "High country",
            text: "Up on Kuwohi, Newfound Gap Road, and the balds along the Appalachian Trail, yellows and reds in the mountain ash and birch start well before anyone down in the valley notices a change.",
          },
          {
            label: "Early-to-mid October",
            title: "Mid-elevation",
            text: "Color kicks in along Roaring Fork Motor Nature Trail, Cades Cove, and the drive up to Newfound Gap. This is usually when the park gets its heaviest crowds of the year, because the colors are dramatic and the weather is still mild.",
          },
          {
            label: "Late October-early November",
            title: "Valley & riverbanks - our turn",
            text: "The lower elevations - Sevierville, Pigeon Forge, Gatlinburg, and the river valleys where our cabins sit - hit peak color last. Oaks and hickories tend to hold on longest, running through deep reds, oranges, and bronze rather than the brighter yellows you see higher up.",
          },
        ],
      },
      {
        kind: "p",
        label: "So which weekend should you book?",
        text: "If you want the dramatic high-elevation reds and don't mind company, aim for the second or third weekend of October. If you'd rather have a quieter trip with fewer crowds and still catch excellent color right outside your door, late October into the first week of November is often the better call - and it's when our own cabins' hillsides and riverbanks look their best.",
      },
      {
        kind: "p",
        note: true,
        text: "Color timing shifts year to year with rainfall and temperature, so for exact conditions close to your trip, the park's fall foliage prediction map and ranger reports are the most reliable source - we're happy to point guests to it once dates are closer.",
      },
    ],
  },
  {
    slug: "smoky-mountains-parking-tag-guide",
    title: "The Smoky Mountains Parking Tag - What Every Guest Needs to Know Before They Go",
    eyebrow: "Visitor Guide",
    excerpt:
      "The park itself is free to enter - your car isn't. Here's what the parking tag costs, where to get one, and the questions we hear every season.",
    readTime: "4 min read",
    publishedAt: "2026-10-22",
    heroImage:
      "https://images.unsplash.com/photo-1776617900964-f32497a6988a?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "Great Smoky Mountains National Park entrance sign surrounded by forest",
    ctaCabinSlug: "the-wth-cabin",
    ctaHeadline: "Plan your park days from right outside Sevierville",
    ctaBody:
      "The WTH Cabin has five bedrooms and sleeps 12, so the whole group can head out early together, tag in hand, before the lots fill up.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "If you're planning a trip to Great Smoky Mountains National Park, here's something that trips up a lot of first-time visitors: the park itself is free to enter, but your car isn't.",
      },
      {
        kind: "p",
        text: "Since 2023, every vehicle parked in the park for more than 15 minutes needs a parking tag displayed on the dashboard. It's not an entrance fee - the Smokies are one of the only national parks with no gate and no admission charge - but it does fund the trail maintenance, restrooms, and ranger staff that a park visited by over 12 million people a year actually needs.",
      },
      {
        kind: "pricingTiles",
        items: [
          { price: "$5", label: "Per day" },
          { price: "$15", label: "Per week", emphasized: true },
          { price: "$40", label: "Per year" },
        ],
      },
      {
        kind: "p",
        text: "If you're staying with us for a long weekend, the weekly tag is almost always the better deal than buying daily ones. And if you visit the Smokies more than two or three times a year, the annual tag pays for itself fast.",
      },
      {
        kind: "p",
        label: "Where to get one.",
        text: "Tags are sold at visitor centers (Sugarlands, Cades Cove, Oconaluftee), at vending machines in most of the larger parking areas, and online in advance through the Great Smoky Mountains Association so you can skip the line and just display it when you arrive.",
      },
      {
        kind: "qa",
        items: [
          {
            q: "Does my America the Beautiful annual parks pass cover this?",
            a: "No - that pass covers entrance fees at parks that charge them. The Smokies don't charge an entrance fee, so the parking tag is a separate, park-specific program.",
          },
          {
            q: "Do I need one for a quick photo stop?",
            a: "Under 15 minutes, no. Planning to hike, picnic, or linger at an overlook? Yes.",
          },
          {
            q: "Does it apply on the free entrance days the Park Service announces each year?",
            a: "The parking tag requirement still applies - those days waive fees elsewhere, not this program.",
          },
        ],
      },
      {
        kind: "p",
        note: true,
        text: "One more local tip: buy your tag the moment you know your travel dates, especially during leaf season in October and November when the main lots fill early and a lot of your morning can disappear just finding parking. A tag in hand means one less thing to think about once you're here.",
      },
    ],
  },
  {
    slug: "locals-weekend-pigeon-forge-gatlinburg",
    title: "A Local's Weekend in Pigeon Forge & Gatlinburg - Where to Eat, Hike, and Unwind",
    eyebrow: "Local's Itinerary",
    excerpt:
      "Skip the rookie itinerary. Here's the weekend we'd actually recommend if you want to feel like a local by Sunday.",
    readTime: "5 min read",
    publishedAt: "2026-10-15",
    heroImage:
      "https://images.unsplash.com/photo-1574779580338-4a0d958fdff1?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "Visitors crossing the Gatlinburg SkyBridge above the town",
    ctaCabinSlug: "chasing-sunset-cabin",
    ctaHeadline: "A quiet place to land after the Parkway",
    ctaBody:
      "Chasing Sunset Cabin is about 30-35 minutes from Pigeon Forge, with mountain views and a private hot tub waiting when you're done with the crowds.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Most first-time visitors plan their trip around the big attractions - Dollywood, the Island, the Gatlinburg strip - and that's a great start. But after years of sending guests out the door each morning, here's the weekend we'd actually recommend if you want to feel like a local by Sunday.",
      },
      {
        kind: "timeline",
        items: [
          {
            label: "Friday evening",
            title: "Ease in",
            text: "Skip the drive into the busiest part of the Parkway on your first night. Grab dinner closer to where you're staying, unpack, and get an early look at the mountains from your deck or hot tub before the trip gets busy. The whole point of a cabin over a hotel room is having a quiet place to land - use it.",
          },
          {
            label: "Saturday morning",
            title: "Into the park before 9am",
            text: "Cades Cove and the main overlooks get genuinely crowded by mid-morning, especially on weekends and during leaf season. An early start gets you wildlife sightings (elk and deer are most active at dawn and dusk), easier parking, and cooler hiking temperatures.",
          },
          {
            label: "Saturday afternoon",
            title: "Downtown Gatlinburg on foot",
            text: "Park once and walk the Parkway - candy shops, the aquarium if you've got kids, and the SkyBridge and SkyLift for a view over the whole valley. If you'd rather skip the crowds entirely, the Gatlinburg Arts & Crafts Community loop just outside downtown is a quieter, prettier drive with working artist studios.",
          },
          {
            label: "Saturday night",
            title: "The Old Mill area",
            text: "This is where we send almost every guest who asks for a dinner recommendation. It's a genuinely historic working gristmill with a cluster of restaurants around it - go for the comfort-food classics and leave room for something sweet from the pottery house next door.",
          },
          {
            label: "Sunday",
            title: "Slow morning, one more hike",
            text: "Before you check out, a short trail is a better send-off than one more shopping stretch on the Parkway. Pack a coffee, take the morning slow, and you'll leave wanting to come back - which, honestly, is most of our guests.",
            relatedSlug: "family-hikes-near-sevierville",
          },
        ],
      },
    ],
  },
  {
    slug: "family-hikes-near-sevierville",
    title: "Easy-to-Moderate Family Hikes Near Sevierville",
    eyebrow: "Family Hikes",
    excerpt:
      "No technical climbing, no experienced-hiker required - just four trails short enough for kids, all within about 30-45 minutes of Sevierville.",
    readTime: "5 min read",
    publishedAt: "2026-10-08",
    heroImage:
      "https://images.unsplash.com/photo-1758812775423-02d680b70bf7?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "Hikers walking beside a small waterfall on a forest trail",
    ctaCabinSlug: "the-wth-cabin",
    ctaHeadline: "Close enough for a pre-nap hike",
    ctaBody:
      "The WTH Cabin's location near Sevierville makes any of these an easy half-day - back in time for the hot tub.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "You don't need to be an experienced hiker to see some of the best scenery in the Smokies. These are the trails we point families toward most often - short enough for kids, no technical climbing, and all within about a 30-45 minute drive of Sevierville.",
      },
      {
        kind: "trailCards",
        items: [
          {
            name: "Metcalf Bottoms Trail to Little Greenbrier School",
            pills: ["~1.2 miles round trip", "Flat", "Historic schoolhouse"],
            text: "An easy, mostly flat walk from the Metcalf Bottoms picnic area to a one-room schoolhouse built in 1882, still standing in a clearing in the woods. A good pick for an easy half-day with young kids, with a picnic area at the trailhead if you want to make lunch part of the trip.",
          },
          {
            name: "Cataract Falls",
            pills: ["Shortest in the park", "Flat", "Good with toddlers"],
            text: "One of the shortest trails in the park, starting right near Sugarlands Visitor Center. It's a short, mostly flat walk through forest to a small waterfall - a good option if you've got very young kids or you're easing into the trip on your first day.",
          },
          {
            name: "Grotto Falls",
            pills: ["Moderate", "Walk-behind waterfall"],
            text: "A step up in distance but still very manageable, and worth it for one reason: this is the only waterfall in the park you can walk behind. It sits along the Roaring Fork Motor Nature Trail, a scenic one-way loop that's an attraction in its own right even if you don't get out of the car. The road closes for winter and is due to reopen April 23, 2027.",
          },
          {
            name: "Cades Cove Loop",
            pills: ["Bike-friendly", "Car-free Wednesdays", "Wildlife"],
            text: "Not a traditional hike, but the 11-mile loop road is closed to vehicles all day on Wednesdays from about May through September, making it one of the best car-free ways to see wildlife and historic cabins at a family pace. Bikes are available to rent near the campground store if you don't want to bring your own.",
          },
        ],
      },
      {
        kind: "p",
        label: "A few things worth knowing before you go:",
        text: "cell service is unreliable to nonexistent inside the park, so download any trail maps ahead of time. Afternoon thunderstorms are common in summer, so mornings are almost always the better call. And bring more water than you think you'll need - even an easy trail feels longer in Tennessee humidity.",
      },
      {
        kind: "p",
        note: true,
        text: "You'll notice Laurel Falls Trail - usually the first easy hike anyone recommends - isn't on this list. It's been closed for rehabilitation work, so we swapped in Metcalf Bottoms above instead. Check the park's current trail conditions page before your trip in case that's changed by the time you visit.",
      },
      {
        kind: "p",
        note: true,
        text: "If you want a printable list with distances and difficulty ratings for all of these, let us know - happy to put one together for guests before check-in.",
      },
    ],
  },
  {
    slug: "what-to-look-for-in-a-smoky-mountain-cabin",
    title: "What to Actually Look for in a Smoky Mountain Cabin",
    eyebrow: "Booking Guide",
    excerpt:
      "Thousands of cabins, and most listing photos blur together. Here's what we'd tell a friend to actually check before booking.",
    readTime: "5 min read",
    publishedAt: "2026-10-01",
    heroImage:
      "https://images.unsplash.com/photo-1754962847548-06ec7fc48de8?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "Log cabin porch overlooking a Smoky Mountain ridge",
    ctaGrid: true,
    ctaHeadline: "See what we built around this list",
    ctaBody:
      "Private hot tubs, real fire pits, and genuine river access on one of them - browse all three.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "There are thousands of cabins listed across Sevierville, Pigeon Forge, and Gatlinburg, and from the outside most listing photos start to blur together - a hot tub on a deck, a mountain view, a fire pit. Here's what we'd tell a friend to actually check before booking.",
      },
      {
        kind: "checklist",
        items: [
          {
            title: "Hot tub location, not just existence.",
            text: "Almost every cabin has one. What matters is whether it's private or visible to neighboring cabins and the road, and whether it's covered - an uncovered tub in a rainstorm, or with pollen season in full swing, is a different experience than you'd expect from the photo.",
          },
          {
            title: "Fire pit vs. fireplace vs. both.",
            text: "A real wood-burning fire pit outdoors is a different experience than an electric indoor fireplace, and listings aren't always clear which you're getting. If an evening fire is part of why you're coming, confirm it's wood-burning (and that firewood is provided or easy to buy nearby) rather than assuming.",
          },
          {
            title: "Actual water access, not just a water view.",
            text: "\"River view\" and \"river access\" get used almost interchangeably in listings, but they're very different things. A cabin with direct, walkable access to a riverbank - where kids can wade or you can sit with your feet in the water - is a specific feature worth asking about directly, not assuming from a photo.",
          },
          {
            title: "Who actually answers if something goes wrong.",
            text: "This is the one that doesn't show up in photos at all. A lot of listings are managed by companies with call centers hours away from the property. Ask directly: if the hot tub heater fails at 9pm, who's coming, and how fast? A locally managed cabin usually means a real answer to that question, not a ticket number.",
          },
          {
            title: "Minimum stay and cancellation terms, read before you fall in love with the photos.",
            text: "These vary a lot cabin to cabin and season to season, and they're far easier to check before you're emotionally attached to a listing than after.",
          },
        ],
      },
      {
        kind: "p",
        note: true,
        text: "We built our own three cabins around these exact things - private hot tubs, real fire pits, genuine river access on one of them, and a local team that actually answers the phone - because these were the details we cared about ourselves before we ever hosted a single guest.",
      },
    ],
  },
  {
    slug: "dollywood-nightflight-expedition",
    title: "NightFlight Expedition: Dollywood's New Ride in Wildwood Grove",
    eyebrow: "Theme Park News",
    excerpt:
      "A $50 million indoor ride that blends a flight simulator, a rapids run, and coaster-style drops - here's what Dollywood's newest attraction actually is.",
    readTime: "4 min read",
    publishedAt: "2026-12-11",
    heroImage:
      "https://images.unsplash.com/photo-1631800743416-962e3c460611?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A father and daughter laughing together on a carnival swing ride",
    ctaCabinSlug: "take-me-to-the-river-cabin",
    ctaHeadline: "Home base for a Dollywood day",
    ctaBody:
      "Come back from a day of rides to a private hot tub and real river access - book the cabin built for exactly that.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Dollywood's biggest attraction investment yet has landed in Wildwood Grove: NightFlight Expedition, a ride built around a Mack Rides rocking-boat vehicle that blends a simulated flight, a whitewater rapids run, and coaster-style drops into one experience inside a purpose-built, 44,000-square-foot building.",
      },
      {
        kind: "qa",
        items: [
          {
            q: "What is NightFlight Expedition?",
            a: "An indoor hybrid ride in Dollywood's Wildwood Grove section - part simulated flight, part rapids boat ride, part roller coaster, all inside one building themed around a nighttime journey.",
          },
          {
            q: "Is it family-friendly?",
            a: "It was built with a 39-inch height requirement, on the lower end for a ride like this, specifically so more of the family can ride together.",
          },
        ],
      },
      {
        kind: "p",
        note: true,
        text: "Ride lineups, hours, and even which attractions are running can shift day to day, especially for something this new. If NightFlight Expedition is the reason you're planning a Dollywood day, call ahead or check dollywood.com first so you're not caught off guard.",
      },
    ],
  },
  {
    slug: "pigeon-forge-racing-coaster",
    title: "The Pigeon Forge Racing Coaster: A Dual-Track Mountain Coaster",
    eyebrow: "Thrill Ride Guide",
    excerpt:
      "Side-by-side tracks built for head-to-head races down the mountain - here's what's replacing the old SkyDome zip line on the Parkway.",
    readTime: "4 min read",
    publishedAt: "2026-12-09",
    heroImage:
      "https://images.unsplash.com/photo-1759841532457-f018f2945f0c?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "Two friends laughing together at a fairground",
    ctaCabinSlug: "the-wth-cabin",
    ctaHeadline: "Coasters by day, mountain views by night",
    ctaBody:
      "The WTH Cabin is about 30-35 minutes from Pigeon Forge, with room for 12 and a quiet porch when the thrill rides are done.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "The old SkyDome zip line site on the Parkway is becoming the Pigeon Forge Racing Coaster, billed as a mountain coaster with dual racing tracks - two side-by-side tracks built so riders can race head-to-head down the mountain instead of taking turns on a single line.",
      },
      {
        kind: "p",
        text: "It joins a Parkway that already has a few mountain coasters worth knowing about if you're planning a coaster day, including the Tennessee Flyer at Ober Gatlinburg and the tracks at The Track Smoky Mountains, which got a refresh of its own this year.",
      },
      {
        kind: "p",
        note: true,
        text: "Brand-new attractions like this one can have shifting opening dates and hours while they work out the kinks. Before you build a day around racing down the mountain, call ahead or check the attraction's own page to confirm it's open and running.",
      },
    ],
  },
  {
    slug: "new-family-fun-pigeon-forge",
    title: "New Family Fun in Pigeon Forge: Flavortown, Slick City, and More",
    eyebrow: "Family Fun Guide",
    excerpt:
      "A Guy Fieri restaurant with bowling, an indoor slide park, and a couple of new candy-and-arcade stops - here's what's new for families on the Parkway.",
    readTime: "5 min read",
    publishedAt: "2026-12-07",
    heroImage:
      "https://images.unsplash.com/photo-1644568500511-f8e1e1ff74f9?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A group of kids smiling while holding bowling balls",
    ctaCabinSlug: "take-me-to-the-river-cabin",
    ctaHeadline: "A home base for a Parkway day",
    ctaBody:
      "Spend the day at the new spots on the Parkway, then come back to a private hot tub and real river access.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "A few buildings on the Pigeon Forge Parkway have changed hands recently, and what's moved in is worth knowing about if you've got kids to entertain between hikes.",
      },
      {
        kind: "venueGroup",
        category: "New in Pigeon Forge",
        items: [
          {
            name: "Guy Fieri's Downtown Flavortown",
            pills: ["Restaurant", "Bowling", "Mountain Mile"],
            text: "A large family entertainment complex in the Mountain Mile development, combining a full Guy Fieri restaurant with bowling lanes and more under one roof.",
          },
          {
            name: "Slick City Action Park",
            pills: ["Indoor", "Slides"],
            text: "An indoor slide and air park that took over the old TopJump building - think oversized slides and bounce courts rather than a traditional trampoline park.",
          },
          {
            name: "Sweets and Play",
            pills: ["Candy", "Arcade"],
            text: "A candy shop and arcade that moved into the former Beyond the Lens building on the Parkway.",
          },
          {
            name: "Sweet Spot",
            pills: ["Sweets", "Treats"],
            text: "Another sweets-and-treats stop, this one in the old Memories Theater building.",
          },
        ],
      },
      {
        kind: "p",
        note: true,
        text: "New entertainment spots like these can take a little while to settle into regular hours after opening. Call ahead or check their websites before building your day around any one of them.",
      },
    ],
  },
  {
    slug: "ripleys-new-attractions-gatlinburg",
    title: "Ripley's Keeps Growing in Gatlinburg and Pigeon Forge",
    eyebrow: "Gatlinburg Update",
    excerpt:
      "Beyond the Aquarium, Ripley's has added a new themed experience in Gatlinburg and an illusion-based attraction in Pigeon Forge.",
    readTime: "4 min read",
    publishedAt: "2026-12-05",
    heroImage:
      "https://images.unsplash.com/photo-1663579170421-d6481b9afa89?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A parent holding a toddler up to look into a large aquarium tank",
    ctaCabinSlug: "the-wth-cabin",
    ctaHeadline: "Room for the whole group after Gatlinburg",
    ctaBody: "Spend the day exploring Ripley's latest attractions, then unwind back at The WTH Cabin.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Ripley's Aquarium is the name most guests already know, but the brand has kept adding to its footprint in both towns.",
      },
      {
        kind: "venueGroup",
        category: "New Ripley's attractions",
        items: [
          {
            name: "Ripley's Venture Realm",
            pills: ["Gatlinburg"],
            text: "A new themed walk-through experience in downtown Gatlinburg, built around an exploration and discovery theme.",
          },
          {
            name: "Ripley's Illusion Lab",
            pills: ["Pigeon Forge"],
            text: "An illusion-based attraction that moved into the former Pigeon Forge Welcome Center building off the Parkway.",
          },
        ],
      },
      {
        kind: "p",
        note: true,
        text: "Hours and ticketing for newer attractions like these can differ from the long-running Aquarium next door. Check Ripley's own site or call ahead before you plan your day around them.",
      },
    ],
  },
  {
    slug: "anakeesta-firefly-experience",
    title: "Anakeesta's Firefly Experience and Its Multi-Year Expansion",
    eyebrow: "Canopy Adventure Guide",
    excerpt:
      "The mountaintop park above downtown Gatlinburg has added a new nighttime experience, with more on the way as part of a five-year expansion.",
    readTime: "4 min read",
    publishedAt: "2026-12-02",
    heroImage:
      "https://images.unsplash.com/photo-1795151805690-671e3ef53ab3?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "A family laughing together in a green forest",
    ctaCabinSlug: "chasing-sunset-cabin",
    ctaHeadline: "Mountain views without the crowds",
    ctaBody:
      "Spend the day at Anakeesta's treetop canopy, then come home to your own mountain view at Chasing Sunset Cabin.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Anakeesta is the mountaintop park just above downtown Gatlinburg, reached by gondola or the Ridge Rambler truck, built around treetop canopy walks and mountain overlooks. It's in the middle of a planned five-year expansion, and the first piece of that - the Firefly Experience, a new nighttime lighting addition - has opened.",
      },
      {
        kind: "p",
        text: "If you've already done Anakeesta during the day, the nighttime version is enough of a different experience to justify a second visit on the same trip. It runs from summer into fall and is due back in 2027.",
      },
      {
        kind: "p",
        label: "Planning a visit?",
        text: "Here's how hours, tickets, and the ride up work.",
        relatedSlug: "anakeesta-hours-seasons-tickets",
      },
      {
        kind: "p",
        note: true,
        text: "Expansion projects like this roll out in phases, and hours for nighttime experiences can vary by season. Check Anakeesta's site or call ahead before you plan an evening around it.",
      },
    ],
  },
  {
    slug: "whats-new-pigeon-forge-gatlinburg",
    title: "What's New in Pigeon Forge & Gatlinburg Right Now",
    eyebrow: "What's New Guide",
    excerpt:
      "A new Dollywood ride, a dual-track mountain coaster, a Guy Fieri entertainment complex, and more - here's a quick roundup of what's actually new in the area.",
    readTime: "6 min read",
    publishedAt: "2026-12-13",
    heroImage:
      "https://images.unsplash.com/photo-1761839271800-f44070ff0eb9?w=1600&q=80&auto=format&fit=crop",
    heroImageAlt: "Two dads carrying kids on their shoulders on a mountain trail",
    ctaGrid: true,
    ctaHeadline: "See all three cabins while you plan your trip",
    ctaBody:
      "Wherever you end up on the Parkway or in downtown Gatlinburg, there's a cabin built for the kind of trip you're planning.",
    body: [
      {
        kind: "p",
        lead: true,
        text: "Pigeon Forge and Gatlinburg add something new most years, and this year is no exception. Here's a quick roundup of what's genuinely new right now, with a deeper look at each one linked below.",
      },
      {
        kind: "timeline",
        items: [
          {
            label: "Dollywood",
            title: "NightFlight Expedition",
            text: "A $50 million indoor ride blending a flight simulator, a rapids run, and coaster-style drops in Wildwood Grove.",
            relatedSlug: "dollywood-nightflight-expedition",
          },
          {
            label: "Pigeon Forge",
            title: "The Racing Coaster",
            text: "A dual-track mountain coaster replacing the old SkyDome zip line on the Parkway.",
            relatedSlug: "pigeon-forge-racing-coaster",
          },
          {
            label: "Also in Pigeon Forge",
            title: "Flavortown & Slick City",
            text: "A Guy Fieri entertainment complex and an indoor slide park, both new to the Parkway.",
            relatedSlug: "new-family-fun-pigeon-forge",
          },
          {
            label: "Gatlinburg",
            title: "Ripley's Venture Realm",
            text: "A new themed walk-through experience from the team behind the Aquarium.",
            relatedSlug: "ripleys-new-attractions-gatlinburg",
          },
          {
            label: "Also in Gatlinburg",
            title: "Anakeesta's Firefly Experience",
            text: "A new nighttime lighting experience, the first phase of a five-year expansion.",
            relatedSlug: "anakeesta-firefly-experience",
          },
        ],
      },
      {
        kind: "p",
        note: true,
        text: "We're not a news outlet, and attraction hours, opening dates, and even whether something is still open can shift quickly, especially this soon after opening. Treat this as a starting point - call ahead or check the attraction's own website before you build a day around any one of them.",
      },
    ],
  },
];

function isPublished(post: BlogPost): boolean {
  return post.publishedAt <= getEasternDateString();
}

export function getBlogPost(slug: string): BlogPost | undefined {
  const post = blogPosts.find((p) => p.slug === slug);
  return post && isPublished(post) ? post : undefined;
}

export function getSortedBlogPosts(): BlogPost[] {
  return blogPosts
    .filter(isPublished)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  return getSortedBlogPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, limit);
}

export function getRelatedPostsForProperty(propertySlug: string, limit = 3): BlogPost[] {
  return getSortedBlogPosts()
    .filter((p) => p.ctaCabinSlug === propertySlug || p.ctaGrid)
    .slice(0, limit);
}
