# Google Analytics 4 Setup Instructions

## Step 1: Add Your Measurement ID

I've implemented all the tracking code! Now you need to add your Google Analytics Measurement ID.

### Get Your Measurement ID:
1. Go to https://analytics.google.com/
2. Create an account if you haven't already
3. Set up a property for "Big Island Auto Care Website"
4. Copy your **Measurement ID** (looks like `G-XXXXXXXXXX`)

### Add the ID to Your Project:

Open `/Users/sashank/Big_Island_Auto_Care/Website/.env.local` and add this line:

```
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

Replace `G-XXXXXXXXXX` with your actual Measurement ID.

## Step 2: Deploy to Vercel

When you deploy to Vercel, add the same environment variable:

1. Go to your Vercel project settings
2. Navigate to "Environment Variables"
3. Add: `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-XXXXXXXXXX`
4. Save and redeploy

## What's Being Tracked

### Automatic Tracking:
- ✅ **Page views** - Every page visit
- ✅ **User sessions** - How long visitors stay
- ✅ **Traffic sources** - Where visitors come from
- ✅ **Device info** - Mobile vs desktop

### Custom Chat Events:
- ✅ **chat_opened** - When someone opens the chat widget
- ✅ **chat_message_sent** - Each message sent (with count)
- ✅ **chat_closed** - When chat is closed (with session duration)

## Viewing Your Data

After setup, visit https://analytics.google.com/ to see:

1. **Real-time** - Live visitor activity
2. **Reports** → **Engagement** → **Events** - See all chat interactions
3. **Custom reports** - Build dashboards for upselling

### Key Metrics for Upselling:
- Chat open rate: `chat_opened / total visitors * 100`
- Average messages per chat: Sum of message counts / chat sessions
- Engagement time: Average chat duration
- Conversion opportunity: Visitors who engage with AI

## Need Help?

If you get stuck setting up GA4, let me know and I can help troubleshoot!
