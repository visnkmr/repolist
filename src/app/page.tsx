"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calculator,
  TrendingUp,
  CreditCard,
  ArrowRight
} from "lucide-react";

export default function Home() {
  
  const investments=[
    {
      title: "Hemo",
      description: "LLM chat interface",
      href: "https://visnkmr.github.io/hemo",
      icon: TrendingUp,
      stats: "AI Tool",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },{
       title: "equitywallet",
       description: "stock tag and monitor portfolio per tag",
       href: "https://visnkmr.github.io/equitywallet",
       icon: TrendingUp,
       stats: "Strategy Tool",
       color: "text-green-600",
       bgColor: "bg-green-50",
     },{
       title: "mf tracker",
       description: "for educational use only.",
       href: "https://visnkmr.github.io/fundwallet",
       icon: TrendingUp,
       stats: "Strategy Tool",
       color: "text-green-600",
       bgColor: "bg-green-50",
     },{
       title: "custom0d",
       description: "chrome extension for educational use only.",
       href: "https://github.com/visnkmr/custom0d",
       icon: TrendingUp,
       stats: "Strategy Tool",
       color: "text-green-600",
       bgColor: "bg-green-50",
     },{
      title: "compare processors",
      description: "Compare processors",
      href: "https://visnkmr.github.io/sortedprocs",
      icon: TrendingUp,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "compare cars",
      description: "Compare processors",
      href: "https://visnkmr.github.io/sortedcars",
      icon: TrendingUp,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },{
      title: "rotate pdf",
      description: "rotate a pdf",
      href: "https://github.com/visnkmr/pdfperpagerotate",
      icon: TrendingUp,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },{
      title: "deckmark",
      description: "mark a chrome tab to recogonise from windowlist",
      href: "https://visnkmr.github.io/deckmark",
      icon: TrendingUp,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    
     {
       title: "expense monitor",
       description: "finance tracker",
       href: "https://visnkmr.github.io/fingraph",
       icon: TrendingUp,
       stats: "Strategy Tool",
       color: "text-green-600",
       bgColor: "bg-green-50",
     },{
       title: "stock tracker",
       description: "Local only stock price tracker for educational use only.",
       href: "https://github.com/visnkmr/candlereplaytest/tree/addstockmon",
       icon: TrendingUp,
       stats: "Strategy Tool",
       color: "text-green-600",
       bgColor: "bg-green-50",
     },{
       title: "gold bond tracker",
       description: "Local only gold bond price tracker for educational use only.",
       href: "https://github.com/visnkmr/candlereplaytest/tree/trendanalysis/src/app/gold-bonds",
       icon: TrendingUp,
       stats: "Strategy Tool",
       color: "text-green-600",
       bgColor: "bg-green-50",
     },{
      title: "Mutual Funds",
      description: "Search and analyze mutual fund performance with XIRR",
      href: "https://visnkmr.github.io/rechargemonitor/mutual-funds",
      icon: TrendingUp,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      title: "SIP Calculator",
      description: "Calculate Systematic Investment Plan returns",
      href: "https://visnkmr.github.io/rechargemonitor/sip",
      icon: Calculator,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
{
       title: "compare processors",
       description: "Compare processors",
       href: "https://visnkmr.github.io/sortedprocs",
       icon: TrendingUp,
       stats: "Utility Tool",
       color: "text-emerald-600",
       bgColor: "bg-emerald-50",
     },
     {
       title: "compare cars",
       description: "Compare cars",
       href: "https://visnkmr.github.io/sortedcars",
       icon: TrendingUp,
       stats: "Utility Tool",
       color: "text-emerald-600",
       bgColor: "bg-emerald-50",
     },{
       title: "rotate pdf",
       description: "rotate a pdf",
       href: "https://github.com/visnkmr/pdfperpagerotate",
       icon: TrendingUp,
       stats: "Utility Tool",
       color: "text-emerald-600",
       bgColor: "bg-emerald-50",
     },{
       title: "deckmark",
       description: "mark a chrome tab to recogonise from windowlist",
       href: "https://visnkmr.github.io/deckmark",
       icon: TrendingUp,
       stats: "Browser Tool",
       color: "text-emerald-600",
       bgColor: "bg-emerald-50",
     },
    {
      title: "Loan Calculator",
      description: "Calculate loan interest and remaining payments",
      href: "https://visnkmr.github.io/rechargemonitor/loan",
      icon: CreditCard,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
{
       title: "Mutual Funds",
       description: "Search and analyze mutual fund performance with XIRR",
       href: "https://visnkmr.github.io/rechargemonitor/mutual-funds",
       icon: TrendingUp,
       stats: "Finance Tool",
       color: "text-emerald-600",
       bgColor: "bg-emerald-50",
     },
     {
       title: "SIP Calculator",
       description: "Calculate Systematic Investment Plan returns",
       href: "https://visnkmr.github.io/rechargemonitor/sip",
       icon: Calculator,
       stats: "Calculator",
       color: "text-purple-600",
       bgColor: "bg-purple-50",
     },
     {
       title: "FD Calculator",
       description: "Calculate Fixed Deposit maturity amounts",
       href: "https://visnkmr.github.io/rechargemonitor/fd",
       icon: TrendingUp,
       stats: "Calculator",
       color: "text-orange-600",
       bgColor: "bg-orange-50",
     },
     {
       title: "Loan Calculator",
       description: "Calculate loan interest and remaining payments",
       href: "https://visnkmr.github.io/rechargemonitor/loan",
       icon: CreditCard,
       stats: "Calculator",
       color: "text-red-600",
       bgColor: "bg-red-50",
     },
     {
       title: "XIRR Calculator",
       description: "Calculate XIRR and investment returns",
       href: "https://visnkmr.github.io/rechargemonitor/xirr",
       icon: TrendingUp,
       stats: "Calculator",
       color: "text-cyan-600",
       bgColor: "bg-cyan-50",
     },
       {
        title: "Expense Amortization",
        description: "Track one-time expenses and their amortized costs",
        href: "https://visnkmr.github.io/rechargemonitor/expenses",
        icon: Calculator,
        stats: "Finance Tool",
        color: "text-orange-600",
        bgColor: "bg-orange-50",
      },
      {
       title: "Expense Amortization",
       description: "Track one-time expenses and their amortized costs",
       href: "https://visnkmr.github.io/rechargemonitor/expenses",
       icon: Calculator,
       bgColor: "bg-orange-50",
     },
     {
       title: "ETF Simulation",
       description: "Simulate ETF investment strategies with negative-day purchasing",
       href: "https://visnkmr.github.io/rechargemonitor/etf-simulation",
       icon: TrendingUp,
       stats: "Strategy Tool",
       color: "text-green-600",
       bgColor: "bg-green-50",
     },
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold">Repolist</h1>
              <p className="text-muted-foreground">
                List of repos
              </p>
            </div>
          </div>
        </header>

        
       {/* <Card className="mt-8">
            <CardHeader>
               <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Show Investment tools
                  </CardTitle>
                  <CardDescription>
                    Tools to calc investment returns in various financial instruments
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowItools(!showItools)}
                >
                  {showItools ? (
                    <>
                      <ChevronUp className="h-4 w-4 mr-2" />
                      Hide Activity
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4 mr-2" />
                      Show Activity
                    </>
                  )}
                </Button>
              </div> 
            </CardHeader>
            <CardContent>*/}
        {/* Investments Grid */}
        {<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {investments.map((tool, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-lg ${tool.bgColor}`}>
                    <tool.icon className={`h-6 w-6 ${tool.color}`} />
                  </div>
                  <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-50 text-gray-600 border">
                    {tool.stats}
                  </span>
                </div>
                <CardTitle className="text-xl">{tool.title}</CardTitle>
                <CardDescription>{tool.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href={tool.href}>
                  <Button className="w-full">
                    Open Tool
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>}
        {/* </CardContent>
        </Card> */}

        
      </div>
    </div>
  );
}
