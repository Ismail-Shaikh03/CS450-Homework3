import React, { Component } from "react";
import "./App.css";
import * as d3 from "d3"

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {wordFrequency:[]};
  }
  componentDidMount() {
    this.renderChart();
  }

  componentDidUpdate() {
    this.renderChart();
  }

  getWordFrequency = (text) => {
    const stopWords = new Set(["the", "and", "a", "an", "in", "on", "at", "for", "with", "about", "as", "by", "to", "of", "from", "that", "which", "who", "whom", "this", "these", "those", "it", "its", "they", "their", "them", "we", "our", "ours", "you", "your", "yours", "he", "him", "his", "she", "her", "hers", "it", "its", "we", "us", "our", "ours", "they", "them", "theirs", "I", "me", "my", "myself", "you", "your", "yourself", "yourselves", "was", "were", "is", "am", "are", "be", "been", "being", "have", "has", "had", "having", "do", "does", "did", "doing", "a", "an", "the", "as", "if", "each", "how", "which", "who", "whom", "what", "this", "these", "those", "that", "with", "without", "through", "over", "under", "above", "below", "between", "among", "during", "before", "after", "until", "while", "of", "for", "on", "off", "out", "in", "into", "by", "about", "against", "with", "amongst", "throughout", "despite", "towards", "upon", "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't", "hadn't", "doesn't", "didn't", "don't", "doesn't", "didn't", "won't", "wouldn't", "can't", "couldn't", "shouldn't", "mustn't", "needn't", "daren't", "hasn't", "haven't", "hadn't"]);
    const words = text.toLowerCase().replace(/[.,/#!$%^&*;:{}=_`~()]/g, "").replace(/\s{2,}/g, " ").split(" ");
    const filteredWords = words.filter(word => !stopWords.has(word));
    return Object.entries(filteredWords.reduce((freq, word) => {
      freq[word] = (freq[word] || 0) + 1;
      return freq;
    }, {}));
  }


  renderChart() {
  const data = this.state.wordFrequency.slice().sort((a,b)=>b[1]-a[1]).slice(0,5);

  const W = 1000, H = 360;
  const margin = { top: 20, right: 20, bottom: 20, left: 20 };
  const innerW = W - margin.left - margin.right;
  const innerH = H - margin.top - margin.bottom;

  const svg = d3.select('.svg_parent').attr('width', W).attr('height', H);
  const g = svg.selectAll('g.cloud')
    .data([null])
    .join('g')
    .attr('class', 'cloud')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  if (!data.length) {
    g.selectAll('text.word').remove();
    this._hadData = false;
    return;
  }

  const counts = data.map(d=>d[1]);
  const cMin = d3.min(counts) || 1;
  const cMax = d3.max(counts) || 1;

  const size = d3.scaleLinear().domain([cMin, cMax]).range([24, 72]);
  const x = d3.scaleLinear()
    .domain([0, Math.max(1, data.length - 1)])
    .range([innerW * 0.12, innerW * 0.92]);
  const yConst = innerH * 0.60;

  const isUpdate = !!this._hadData;
  const t = g.transition().duration(800);

  const sel = g.selectAll('text.word')
    .data(data, d => d[0]);

  sel.exit().transition(t).style('opacity', 0).remove();

  const enter = sel.enter()
    .append('text')
    .attr('class', 'word')
    .attr('text-anchor', 'middle')
    .style('font-family', 'serif')
    .attr('fill', '#111')
    .attr('x', (d,i) => x(i))
    .attr('y', yConst)
    .text(d => d[0])
    .style('opacity', 0)
    .style('font-size', isUpdate ? (d => `${Math.max(12, size(d[1]) * 0.7)}px`) : '1px');

  enter.transition(t)
    .style('opacity', 1)
    .style('font-size', d => `${size(d[1])}px`);

  sel.transition(t)
    .attr('x', (d,i) => x(i))
    .attr('y', yConst)
    .style('font-size', d => `${size(d[1])}px`)
    .style('opacity', 1);

  this._hadData = true;
}

  render() {
    return (
      <div className="parent">
        <div className="child1" style={{width: 1000 }}>
        <textarea type="text" id="input_field" style={{ height: 150, width: 1000 }}/>
          <button type="submit" value="Generate Matrix" style={{ marginTop: 10, height: 40, width: 1000 }} onClick={() => {
                var input_data = document.getElementById("input_field").value
                this.setState({wordFrequency:this.getWordFrequency(input_data)})
              }}
            > Generate WordCloud</button>
        </div>
        <div className="child2"><svg className="svg_parent"></svg></div>
      </div>
    );
  }
}

export default App;
