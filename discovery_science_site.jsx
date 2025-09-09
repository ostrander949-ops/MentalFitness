import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <section className="mb-16 text-center">
        <motion.h1
          className="text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Mental Fitness & Success Creation Coaching
        </motion.h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Helping ambitious leaders strengthen their mindset, overcome internal barriers,
          and create aligned, lasting success.
        </p>
        <Button className="mt-6 px-6 py-3 text-lg rounded-2xl shadow-md">
          Book a Free Discovery Call
        </Button>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {[
          {
            title: "Mental Fitness Coaching",
            desc:
              "Train your mind like a muscle. Reduce stress, improve clarity, and sustain peak performance through evidence-based mental fitness practices.",
          },
          {
            title: "Success Creation Framework",
            desc:
              "Break out of autopilot. Align your actions with your values and goals. This program empowers leaders to achieve lasting, purpose-driven success.",
          },
          {
            title: "1:1 and Group Coaching",
            desc:
              "Customized coaching containers that foster deep self-awareness, accountability, and powerful habit shifts—available for individuals and teams.",
          },
        ].map(({ title, desc }, i) => (
          <Card key={i} className="rounded-2xl shadow-xl p-4">
            <CardContent>
              <h2 className="text-xl font-semibold mb-2">{title}</h2>
              <p className="text-gray-600 text-sm">{desc}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="text-center mb-16">
        <motion.h2
          className="text-3xl font-bold mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Meet Your Coach
        </motion.h2>
        <p className="text-gray-700 max-w-2xl mx-auto">
          With 20+ years in sales development, performance training, and executive coaching, Monty Ostrander combines Sandler methodology with cognitive science and mindset mastery to help growth-minded professionals unlock their full potential.
        </p>
      </section>

      <section className="text-center">
        <motion.h2
          className="text-3xl font-bold mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          Ready to Build Mental Strength and Lasting Success?
        </motion.h2>
        <Button className="mt-4 px-6 py-3 text-lg rounded-2xl shadow-md">
          Let’s Talk
        </Button>
      </section>
    </div>
  );
}
