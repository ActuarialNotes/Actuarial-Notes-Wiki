---
aliases:
  - IDF Curve
  - IDF Curves
  - Intensity-Duration-Frequency Curves
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:13dac6e8154671655947ac565c9fc3d165858a8610abff5c506550e3d9b5a6b0
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/Concepts/Intensity-Duration-Frequency Curve.md
---

An **Intensity-Duration-Frequency Curve**, or IDF curve, is a graph of extreme rainfall at one weather station: for each return period, it gives the average rainfall intensity of the storm of each duration. Engineers and planners use it to size drains and other infrastructure for the rainfall they are meant to handle.

An IDF curve describes three things:

1. **Duration**: the length of the storm, typically from 5 minutes to 24 hours, on the horizontal axis.
2. **Intensity**: the average rainfall rate over that duration, in mm/h, on the vertical axis.
3. **Frequency**: how often a storm that intense is expected, as a return period, one line per return period.

To read one, choose the duration and the return period, then read the intensity off that line. An event with a return period of $T$ years has a probability of $1/T$ of occurring in any year. A 1-in-20 year storm has a 5% chance each year.

> [!example]- How much rain falls in this storm, and how likely is it in a given year? {Example}
> A drain must handle the 1-in-100 year storm of 1 hour. The station's 1-in-100 year line reads 45 mm/h at 1 hour.
>
> > [!answer]-
> > - The intensity is an average rate over the duration, so 1 hour at 45 mm/h is 45 mm of rain.
> > - The return period is 100 years, so the probability in any year is $1/100 = 1\%$.

Environment and Climate Change Canada's IDF curves also mark how uncertain each value is. A solid line or cross means the 95% confidence interval is narrower than 25% of the central value. A dashed line or circled cross means it is wider, which happens more often at short durations and long return periods.

## How IDF curves are produced

Environment and Climate Change Canada starts from a station's rain gauge records. For each duration it takes the largest rainfall of each year, the annual maximum series, and produces curves only for a station with 10 or more years of it. Each duration's series is fitted to the Gumbel extreme value distribution by the method of moments, so the rainfall with a return period of $T$ years is

> $$x_T = \bar{x} + K_T\, s$$

> $$K_T = -\frac{\sqrt{6}}{\pi}\left(0.5772 + \ln\left(\ln\frac{T}{T-1}\right)\right)$$

- $\bar{x}$ is the mean of the annual maximum series.
- $s$ is the standard deviation of the annual maximum series.
- $K_T$ is the Gumbel frequency factor for the return period $T$.

The estimate is for the station's location alone, not for the rainfall over a wider area.

> [!example]- A 1-hour annual maximum series has mean 30 mm and standard deviation 10 mm. What is the 1-in-100 year 1-hour rainfall? {Example}
> - The frequency factor is $K_{100} = -\frac{\sqrt{6}}{\pi}(0.5772 + \ln(\ln(100/99))) = 3.137$.
> - The 1-in-100 year rainfall is $30 + 3.137 \times 10 = 61.4$ mm.
> - Over 1 hour, that is an intensity of 61.4 mm/h.

## Climate change-scaled IDF curves

A historical IDF curve is built from past rainfall, so it does not include the change in extreme rainfall expected from [[Climate Change|climate change]]. Environment and Climate Change Canada recommends scaling a historical intensity by the projected warming. The future intensity is

> $$R_P = R_C \times 1.07^{\Delta T}$$

- $R_C$ is the historical intensity read off the IDF curve for the duration and return period.
- $\Delta T$ is the change in 30-year mean annual temperature at the location, in °C, for the chosen future period and emissions scenario.

The change $\Delta T$ is computed for each model of an ensemble of climate models, and the resulting intensities are summarised by [[Percentile|percentiles]] before one is chosen for design. ClimateData.ca publishes scaled IDF data for every IDF station.

> [!example]- The historical 1-in-100 year 1-hour intensity is 45 mm/h, and a climate model projects 2.5 °C of warming by 2061–2090. What is the projected intensity? {Example}
> - The scaling factor is $1.07^{2.5} = 1.184$.
> - The projected intensity is $45 \times 1.184 = 53.3$ mm/h, 18% more than the historical value.

### Choosing the projection period

The future period is set by the asset's life. In ClimateData.ca's worked example, an asset built in 2020 with a 50-year design life ends its life around 2070, so the future temperature is the 30-year mean for 2061–2090, which brackets 2070. The historical temperature is the 30-year mean centred on the middle of the years of rainfall records behind the historical curve. $\Delta T$ is the difference between the two for each climate model and emissions scenario.

> [!example]- A culvert is built in 2030 with a 50-year design life. Which 30-year period gives its future temperature? {Example}
> - Its life ends around $2030 + 50 = 2080$.
> - A 30-year period bracketing 2080 is 2071–2100.

### Summarising an ensemble

Each climate model gives its own $\Delta T$, so each gives its own future intensity. ClimateData.ca's example summarises them for each scenario by percentiles, such as the 10th, 50th and 90th, and suggests the upper end of the high-emissions (RCP 8.5) results where the consequences of failure are severe.

> [!example]- What is the median projected intensity from these five models? {Example}
> The historical 1-in-100 year 1-hour intensity is 45 mm/h. Five climate models project these temperature changes for 2061–2090 under one scenario:
>
> | Model | $\Delta T$ (°C) | $R_P$ (mm/h) |
> | :--- | ---: | ---: |
> | 1 | 1.8 | 50.8 |
> | 2 | 2.2 | 52.2 |
> | 3 | 2.5 | 53.3 |
> | 4 | 3.0 | 55.1 |
> | 5 | 3.6 | 57.4 |
>
> > [!answer]-
> > - Each $R_P$ is $45 \times 1.07^{\Delta T}$, so model 1's is $45 \times 1.07^{1.8} = 50.8$ mm/h.
> > - The median of five sorted values is the third, $53.3$ mm/h.
> > - The highest, $57.4$ mm/h, is 28% above the historical intensity.

### Quantile matching

Temperature scaling is one of two methods in Western University's [[IDF_CC Tool (Western University - 2026)|IDF_CC tool]]. The other, Equidistant Quantile Matching, takes the change in a climate model's distribution of annual maximum rainfall between its baseline and future periods and applies it to the observed sub-daily annual maxima.

> [!trap] A return period is not a schedule
> A 1-in-25 year rainfall does not come every 25 years. It has a 4% chance in each year, so it can happen in two years running or not at all in 30 years.

## Sources

- [[IDF Data and Climate Change (ClimateData.ca - 2025)]]
- [[IDF_CC Tool (Western University - 2026)]]
- [IDF Curves 101 (ClimateData.ca)](https://climatedata.ca/resource/idf-curves-101/), read 2026-12-14.
