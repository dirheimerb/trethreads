# The State of Cross-Platform Development in 2024: An Honest Assessment

I've built things in React Native, Flutter, SwiftUI, and traditional web. I've written PCF controls that run inside Dynamics 365 and React components that run everywhere. I've felt the promise of "write once, run anywhere" and the reality of "write once, debug everywhere."

Here's where I think cross-platform development actually stands, with less marketing and more honesty.

## The Promise That Keeps Promising

Every few years, a new framework promises to solve cross-platform development forever. Write your code once, deploy to iOS, Android, web, desktop. Your team stays small. Your codebase stays unified. Money is saved. Time is reclaimed.

This promise has been made by:
- Java ("Write once, run anywhere")
- PhoneGap / Cordova
- Xamarin
- React Native
- Flutter
- Various web-wrapper solutions
- Now: React Native with the new architecture, Flutter with better web support, and a dozen new entrants

Each generation gets closer. Each generation also reveals new tradeoffs we didn't anticipate.

## Where We Actually Are

**React Native** has matured significantly. The new architecture with JSI and Fabric addresses real performance problems. Companies like Shopify, Discord, and Microsoft use it in production. It's a legitimate choice now, not a compromise.

But: native module maintenance remains painful. When you need to touch platform-specific code—and you will—you're suddenly maintaining three codebases, not one. The JavaScript bridge, even with improvements, still introduces latency that native apps don't have.

**Flutter** is technically impressive. Dart is underrated as a language. The widget system is coherent. Hot reload actually works. Google's investment has been substantial.

But: Dart is a bet. It's not JavaScript, which means your web developers can't just jump in. Flutter for web is better than it was but still produces unusually large bundles. And Google's history of abandoning products makes some teams nervous, fairly or not.

**SwiftUI and Jetpack Compose** have made native development much more pleasant. If you're only targeting one platform, these are clearly the right choice. The question is whether targeting one platform is a luxury you can afford.

**PWAs and web apps** keep improving. Safari finally added push notifications. Offline support works better than ever. For many apps, especially content-focused ones, a well-built web app is genuinely enough.

But: the gap between a web app and a native app is still perceptible. Animations, gestures, system integration—web apps feel like web apps. Sometimes that's fine. Sometimes it's not.

## The Honest Tradeoff Matrix

Here's how I actually think about the decision:

**Go native (SwiftUI/Kotlin) if:**
- Performance is critical (games, video, real-time)
- You need deep platform integration (HealthKit, CallKit, background processing)
- You have the budget for two teams or one team that knows both platforms
- Your users expect premium platform-specific experiences

**Go React Native if:**
- You have a JavaScript/React team
- Your app is mostly UI with standard patterns
- You need to ship fast and iterate
- You can accept "good enough" native performance

**Go Flutter if:**
- You're starting fresh without JavaScript legacy
- You want the best hot reload experience
- Custom UI matters more than platform conventions
- You can bet on Dart and Google's commitment

**Go web-first if:**
- Content is the product, not interaction
- You need to reach maximum users with minimum friction
- Your budget is genuinely limited
- App store restrictions are a problem for your business

## What Nobody Talks About

Here's what framework evangelists won't tell you:

**The 80/20 problem.** Cross-platform gets you 80% of the way there with 20% of the effort. Then you spend 80% of your remaining effort on the last 20%—the platform-specific edge cases, the native modules that don't exist, the performance problems in critical paths. Budget for this.

**Hiring is different.** React Native jobs attract web developers who want to learn mobile. Flutter jobs attract developers who want to learn Dart. Native jobs attract specialists. The talent pools are different, and your choice constrains your hiring.

**The deprecation treadmill.** Cross-platform frameworks change faster than platforms. If you built a React Native app three years ago, you've probably had to deal with significant migration work. Native APIs change too, but more slowly and with better deprecation paths.

**Testing is harder.** Not impossible, just harder. You're testing across two platforms with different behaviors, different device fragmentation, different edge cases. Your CI pipeline gets complex.

**Design systems need adaptation.** Material Design looks wrong on iOS. Human Interface Guidelines look wrong on Android. Either you pick one and accept it'll feel foreign on one platform, or you maintain two design variants—at which point, how much are you really saving?

## My Current Take

After building on multiple platforms, here's my personal hierarchy:

For a startup with limited resources: React Native, with the expectation that you'll go native for performance-critical features.

For an enterprise app with complex integrations: native, because the long-term maintenance cost of cross-platform fighting with platform APIs exceeds the upfront savings.

For a content app or simple utility: PWA first, native later if metrics justify it.

For a personal project where you want to learn: whatever interests you most. The learning is the point.

## The Uncomfortable Truth

Cross-platform development is a tradeoff, not a solution. You're trading native expertise for generalist velocity. You're trading platform-specific polish for unified codebases. You're trading access to cutting-edge platform features for framework-supported common denominators.

Sometimes these tradeoffs are worth it. Sometimes they're not. The mistake is thinking you can escape the tradeoff entirely.

"Write once, run anywhere" is still a lie. "Write mostly once, run anywhere with platform-specific pain points" is closer to the truth.

Pick based on your team, your timeline, your users, and your stomach for framework churn. There's no universal right answer. Just your right answer, for now, knowing it might change.

The frameworks will keep improving. The promise will keep being made. And developers will keep finding that the last 20% is where the real work happens.
